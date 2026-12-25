import { runDurableObjectAlarm } from "cloudflare:test";
import { env, exports } from "cloudflare:workers";
import * as v from "valibot";
import { apply } from "../rules/apply";
import { createMatch } from "../rules/createMatch";
import type { GameState } from "../rules/GameState";
import { describe, expect, it, vi } from "vitest";
import { GAME_ACTION_SCHEMA } from "./GAME_ACTION_SCHEMA";
import { MATCH_SETUP_SCHEMA } from "./MATCH_SETUP_SCHEMA";
import { alarmOf } from "./testing/alarmOf";
import { closeWhileAway } from "./testing/closeWhileAway";
import { continueAll } from "./testing/continueAll";
import { databaseRowsUsedBy } from "./testing/databaseRowsUsedBy";
import { giveActions } from "./testing/giveActions";
import { matchRecordsOf } from "./testing/matchRecordsOf";
import { rejectedReply } from "./testing/rejectedReply";
import { roomOfReply } from "./testing/roomOfReply";
import { ROWS_WRITTEN_PER_MATCH_END } from "./testing/ROWS_WRITTEN_PER_MATCH_END";
import { runningMatchOf } from "./testing/runningMatchOf";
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

const REPLAY_SCHEMA = v.object({
  seed: v.number(),
  setup: MATCH_SETUP_SCHEMA,
  actionLog: v.array(v.object({ action: GAME_ACTION_SCHEMA })),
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

async function exportedReplayOf(id: string): Promise<v.InferOutput<typeof REPLAY_SCHEMA>> {
  return v.parse(REPLAY_SCHEMA, JSON.parse((await env.ROOMS.getByName(id).replay()) ?? "null"));
}

function replayed({ seed, setup, actionLog }: v.InferOutput<typeof REPLAY_SCHEMA>): GameState {
  let { state } = createMatch(3, seed, setup.startedAt, setup.clockScale);
  for (const { action } of actionLog) {
    const result = apply(state, action);
    if (!result.ok) {
      throw new Error(`the replay refused ${action.type}: ${result.error}`);
    }
    state = result.value;
  }
  return state;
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

  it("ends a saved game of 4 with few enough rows, and a record in the history of each", async () => {
    const names = ["Rows1", "Rows2", "Rows3", "Rows4"];
    const game = await runningMatchOf(names);
    await giveActions(game.id, "Rows1", 7);
    await closeWhileAway(game.id);
    await leave(game, 3);
    await leave(game, 2);

    const { written } = await databaseRowsUsedBy(async () => leave(game, 1));

    expect(await savedRoomRow(game.id)).toBeNull();
    expect(await matchRecordsOf(names)).toMatchObject([{ inHistoriesOf: names }]);
    expect(written).toBe(12);
    expect(written).toBeLessThanOrEqual(ROWS_WRITTEN_PER_MATCH_END);
  });

  it("leaves a match whose exported log replays to exactly the saved state", async () => {
    const game = await savedGameOf(["Exact1", "Exact2", "Exact3"]);
    await continueAll(game);
    for (const token of game.tokens) {
      await sendAs(token, "answer_start", { answer: "yes" });
    }
    await closeWhileAway(game.id);
    await leave(game, 1);

    const replay = await exportedReplayOf(game.id);

    expect(
      replay.actionLog.map(({ action }) => action.type).filter((type) => type !== "time_out"),
    ).toEqual(["close_match", "continue_match", "close_match", "leave_match"]);
    expect(replayed(replay)).toEqual((await savedStateOf(game.id)).game);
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
