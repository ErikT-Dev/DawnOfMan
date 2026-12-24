import { runDurableObjectAlarm } from "cloudflare:test";
import { env, exports } from "cloudflare:workers";
import * as v from "valibot";
import { describe, expect, it, vi } from "vitest";
import { alarmOf } from "./testing/alarmOf";
import { closeWhileAway } from "./testing/closeWhileAway";
import { continueAll } from "./testing/continueAll";
import { rejectedReply } from "./testing/rejectedReply";
import { roomOfReply } from "./testing/roomOfReply";
import type { SavedGame } from "./testing/SavedGame";
import { savedGameOf } from "./testing/savedGameOf";
import { savedRoomRow } from "./testing/savedRoomRow";
import { savedStateOf } from "./testing/savedStateOf";
import { sendAs } from "./testing/sendAs";
import { testRoomOf } from "./testing/testRoomOf";
import { unfinishedPlayersOf } from "./testing/unfinishedPlayersOf";
import { watchConsole } from "./testing/watchConsole";

const SAVED_GAMES_REPLY_SCHEMA = v.object({
  view: v.object({
    savedGames: v.array(
      v.object({ players: v.array(v.object({ username: v.string(), hasLeft: v.boolean() })) }),
    ),
  }),
});

type RoomTab = {
  readonly received: ReadonlyArray<unknown>;
};

async function openRoomTab(code: string, token: string): Promise<RoomTab> {
  const { webSocket: socket } = await exports.default.fetch(
    `https://dawn-of-man.test/api/rooms/${code}/connect`,
    { headers: { Upgrade: "websocket", "Sec-WebSocket-Protocol": `dawn-of-man, ${token}` } },
  );
  if (socket === null) {
    throw new Error("the room did not open a connection");
  }
  const received: unknown[] = [];
  socket.addEventListener("message", (event) => {
    received.push(JSON.parse(String(event.data)));
  });
  socket.accept();
  return { received };
}

async function leave({ code, tokens }: SavedGame, player: number): Promise<unknown> {
  return (await sendAs(tokens[player] ?? "", "leave_match", { code })).reply;
}

function whoLeftIn(reply: unknown): ReadonlyArray<string> {
  const { savedGames } = v.parse(SAVED_GAMES_REPLY_SCHEMA, reply).view;
  return savedGames.flatMap(({ players }) =>
    players.filter(({ hasLeft }) => hasLeft).map(({ username }) => username),
  );
}

async function replayCodesOf(id: string): Promise<ReadonlyArray<unknown>> {
  const { results } = await env.DB.prepare("SELECT code FROM replays WHERE room_id = ?")
    .bind(id)
    .all();
  return results.map(({ code }) => code);
}

describe("a player who leaves a saved game", () => {
  it("has it no more, while the others keep it and see who left", async () => {
    const game = await savedGameOf(["Kept1", "Kept2", "Kept3"]);

    expect(await leave(game, 1)).toMatchObject({ view: { room: null, savedGames: [] } });

    expect(await leave(game, 1)).toEqual(rejectedReply("not_a_player"));
    const { reply } = await sendAs(game.tokens[0] ?? "", "open_site");
    const { round } = (await savedStateOf(game.id)).game;
    expect(reply).toMatchObject({ view: { savedGames: [{ code: game.code, round }] } });
    expect(whoLeftIn(reply)).toEqual(["Kept2"]);
  });

  it("makes the last player left win, and the room goes but its replay stays", async () => {
    const game = await savedGameOf(["Last1", "Last2"]);

    expect(await leave(game, 1)).toMatchObject({ view: { room: null, savedGames: [] } });

    expect(await savedRoomRow(game.id)).toBeNull();
    expect(await unfinishedPlayersOf(game.id)).toEqual([]);
    expect(await replayCodesOf(game.id)).toEqual([game.code]);
    expect(await env.ROOMS.getByName(game.id).replay()).toContain("leave_match");
    expect(await alarmOf(game.id)).toBeGreaterThan(Date.now());
    expect((await sendAs(game.tokens[0] ?? "", "open_site")).reply).toMatchObject({
      view: { savedGames: [] },
    });
  });

  it("ends the match for the one who waits in its room to continue it", async () => {
    const game = await savedGameOf(["Waits1", "Waits2"]);
    const [waiting = ""] = game.tokens;
    await sendAs(waiting, "continue_game", { code: game.code });
    const tab = await openRoomTab(game.code, waiting);

    await leave(game, 1);

    expect(await savedRoomRow(game.id)).toMatchObject({ state: "ended", players: 1, inRoom: 1 });
    expect(roomOfReply((await sendAs(waiting, "open_site")).reply)).toMatchObject({
      state: "ended",
    });
    await expect.poll(() => tab.received).toContainEqual(expect.objectContaining({ type: "view" }));
  });

  it("opens the start question when only they were still missing", async () => {
    const game = await savedGameOf(["Missing1", "Missing2", "Missing3"]);
    const [first = "", second = ""] = game.tokens;
    await continueAll({ ...game, tokens: [first, second] });

    await leave(game, 2);

    const room = roomOfReply((await sendAs(first, "open_site")).reply);
    expect(room).toMatchObject({ state: "waiting", size: 2 });
    expect(room.startQuestionEndsAt).toBeGreaterThan(Date.now());
    for (const token of [first, second]) {
      await sendAs(token, "answer_start", { answer: "yes" });
    }
    expect(await savedRoomRow(game.id)).toMatchObject({ state: "running", players: 2 });
  });

  it("is taken out of its waiting room, and those left are asked anew", async () => {
    const game = await savedGameOf(["Anew1", "Anew2", "Anew3"]);
    const [first = "", , leaver = ""] = game.tokens;
    await continueAll(game);
    await sendAs(first, "answer_start", { answer: "yes" });

    expect(await leave(game, 2)).toMatchObject({ view: { room: null } });

    const room = roomOfReply((await sendAs(first, "open_site")).reply);
    expect(room).toMatchObject({ size: 2, players: ["Anew1", "Anew2"], accepted: [] });
    expect(room.startQuestionEndsAt).toBeGreaterThan(Date.now());
    expect((await sendAs(leaver, "join_room", { code: game.code })).reply).toEqual(
      rejectedReply("room_not_found"),
    );
  });

  it("leaves a saved game behind when they waited in its room alone", async () => {
    const game = await savedGameOf(["Alone1", "Alone2", "Alone3"]);
    await sendAs(game.tokens[0] ?? "", "continue_game", { code: game.code });

    await leave(game, 0);

    expect(await savedRoomRow(game.id)).toMatchObject({ state: "saved", players: 0, inRoom: 0 });
    expect(await unfinishedPlayersOf(game.id)).toEqual(["Alone2", "Alone3"]);
  });

  it("is noted by the room's alarm when the database was away", async () => {
    const game = await savedGameOf(["Retry1", "Retry2"]);
    watchConsole();
    const failing = vi.spyOn(env.DB, "batch").mockRejectedValue(new Error("away"));
    await leave(game, 1);
    failing.mockRestore();
    expect(await savedRoomRow(game.id)).toMatchObject({ state: "saved" });

    await runDurableObjectAlarm(env.ROOMS.getByName(game.id));

    expect(await savedRoomRow(game.id)).toBeNull();
    expect(await replayCodesOf(game.id)).toEqual([game.code]);
  });

  it("ends a saved test match, whose room goes at once", async () => {
    const { id, code, token } = await testRoomOf("SavedBots", 3);
    await closeWhileAway(id);
    expect(await savedRoomRow(id)).toMatchObject({ state: "saved" });

    await sendAs(token, "leave_match", { code });

    expect(await savedRoomRow(id)).toBeNull();
  });
});
