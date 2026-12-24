import { evictDurableObject, runDurableObjectAlarm, runInDurableObject } from "cloudflare:test";
import { env, exports } from "cloudflare:workers";
import { describe, expect, it, onTestFinished, vi } from "vitest";
import { alarmOf } from "./testing/alarmOf";
import { closeWhileAway } from "./testing/closeWhileAway";
import { databaseRows } from "./testing/databaseRows";
import { makeGuestToken } from "./testing/makeGuestToken";
import { matchEndedOnWaking } from "./testing/matchEndedOnWaking";
import { rejectedReply } from "./testing/rejectedReply";
import { roomOfReply } from "./testing/roomOfReply";
import { runningMatchOf } from "./testing/runningMatchOf";
import type { SavedGame } from "./testing/SavedGame";
import { savedRoomRow } from "./testing/savedRoomRow";
import { savedStateOf } from "./testing/savedStateOf";
import { sendAs } from "./testing/sendAs";
import { testRoomOf } from "./testing/testRoomOf";
import { unfinishedPlayersOf } from "./testing/unfinishedPlayersOf";
import { watchConsole } from "./testing/watchConsole";

const VOTE_LASTS_MS = 60_000;
const LEFT_ROOM = 4002;
const MATCH_CLOSED = 4006;

type RoomTab = {
  readonly received: ReadonlyArray<unknown>;
  readonly closed: Promise<number>;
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
  const closed = new Promise<number>((resolve) => {
    socket.addEventListener("close", (event) => {
      resolve(event.code);
    });
  });
  socket.accept();
  return { received, closed };
}

async function leave({ code, tokens }: SavedGame, player: number): Promise<unknown> {
  return (await sendAs(tokens[player] ?? "", "leave_match", { code })).reply;
}

async function replaysOf(id: string): Promise<unknown> {
  return env.DB.prepare("SELECT count(*) AS kept FROM replays WHERE room_id = ?")
    .bind(id)
    .first("kept");
}

async function isEveryoneAwayIn(id: string): Promise<boolean> {
  return runInDurableObject(
    env.ROOMS.getByName(id),
    (instance, { storage }) =>
      storage.sql.exec("SELECT away_at FROM everyone_away").toArray().length > 0,
  );
}

describe("a player who leaves a running match", () => {
  it("stays in its room until they leave that too, and then can leave nothing twice", async () => {
    const match = await runningMatchOf(["Stays1", "Stays2", "Stays3"]);
    const [first = "", leaver = ""] = match.tokens;
    const { code, id } = match;

    const left = roomOfReply(await leave(match, 1));

    expect(left.state).toBe("running");
    expect(left.players).toContain("Stays2");
    expect(await unfinishedPlayersOf(id)).toEqual(["Stays1", "Stays3"]);
    expect(await leave(match, 1)).toEqual(rejectedReply("not_a_player"));
    expect((await sendAs(leaver, "call_close_vote", { code })).reply).toEqual(
      rejectedReply("not_a_player"),
    );
    expect((await sendAs(first, "leave_room", { code })).reply).toEqual(
      rejectedReply("room_not_waiting"),
    );

    expect((await sendAs(leaver, "leave_room", { code })).reply).toMatchObject({
      view: { room: null, savedGames: [] },
    });

    expect(await savedRoomRow(id)).toMatchObject({
      state: "running",
      players: 2,
      matchPlayers: 3,
      inRoom: 2,
    });
    const seen = roomOfReply((await sendAs(first, "open_site")).reply);
    expect(seen.players).toHaveLength(2);
    expect([...seen.matchPlayers].sort()).toEqual(["Stays1", "Stays2", "Stays3"]);
    expect(await leave(match, 1)).toEqual(rejectedReply("not_a_player"));
  });

  it("is taken out of its room by going to another, and those still playing are not", async () => {
    const match = await runningMatchOf(["Moves1", "Moves2", "Moves3"]);
    const [playing = "", leaver = ""] = match.tokens;
    const tab = await openRoomTab(match.code, leaver);
    const newRoom = { isPublic: false, size: 2 };
    expect((await sendAs(leaver, "create_room", newRoom)).reply).toEqual(
      rejectedReply("already_busy"),
    );
    await leave(match, 1);

    const { reply } = await sendAs(leaver, "create_room", newRoom);

    expect(roomOfReply(reply)).toMatchObject({ state: "waiting", players: ["Moves2"] });
    expect(await tab.closed).toBe(LEFT_ROOM);
    expect(await savedRoomRow(match.id)).toMatchObject({ players: 2, inRoom: 2 });
    expect((await sendAs(playing, "create_room", newRoom)).reply).toEqual(
      rejectedReply("already_busy"),
    );
  });

  it("makes the last other player win, and everyone in the room sees the end", async () => {
    const match = await runningMatchOf(["Wins1", "Wins2"]);
    const tab = await openRoomTab(match.code, match.tokens[0] ?? "");

    expect(roomOfReply(await leave(match, 1))).toMatchObject({ state: "ended" });

    const { game, players } = await savedStateOf(match.id);
    const departed = game.tribes.find(({ departure }) => departure !== null)?.seat;
    expect(game.winners).toEqual(
      players.filter(({ seat }) => seat !== departed).map(({ seat }) => seat),
    );
    expect(await savedRoomRow(match.id)).toMatchObject({ state: "ended", inRoom: 2 });
    expect(await unfinishedPlayersOf(match.id)).toEqual([]);
    expect(await replaysOf(match.id)).toBe(1);
    await expect.poll(() => JSON.stringify(tab.received)).toContain('"state":"ended"');
    expect(await leave(match, 0)).toEqual(rejectedReply("room_not_found"));
  });

  it("is noted by the next alarm when the database was away", async () => {
    const match = await runningMatchOf(["Later1", "Later2", "Later3"]);
    watchConsole();
    const failing = vi.spyOn(env.DB, "batch").mockRejectedValue(new Error("away"));
    await leave(match, 2);
    failing.mockRestore();
    expect(await unfinishedPlayersOf(match.id)).toHaveLength(3);
    expect(await alarmOf(match.id)).not.toBeNull();
    await evictDurableObject(env.ROOMS.getByName(match.id));

    await runDurableObjectAlarm(env.ROOMS.getByName(match.id));

    expect(await unfinishedPlayersOf(match.id)).toEqual(["Later1", "Later2"]);
  });

  it("can leave again when the database still has them in the match", async () => {
    const match = await runningMatchOf(["Again1", "Again2", "Again3"]);
    watchConsole();
    const failing = vi.spyOn(env.DB, "batch").mockRejectedValue(new Error("away"));
    await leave(match, 2);
    failing.mockRestore();

    expect(await leave(match, 2)).toMatchObject({ type: "site_view" });

    expect(await unfinishedPlayersOf(match.id)).toEqual(["Again1", "Again2"]);
  });

  it("goes to the lobby without a saved game when the match closes", async () => {
    const match = await runningMatchOf(["Closes1", "Closes2", "Closes3"]);
    const [player = "", , leaver = ""] = match.tokens;
    await leave(match, 2);
    const leaversTab = await openRoomTab(match.code, leaver);
    const playersTab = await openRoomTab(match.code, player);

    await sendAs(player, "call_close_vote", { code: match.code });

    expect(await leaversTab.closed).toBe(LEFT_ROOM);
    expect(await playersTab.closed).toBe(MATCH_CLOSED);
    expect(await savedRoomRow(match.id)).toMatchObject({ state: "saved", inRoom: 0 });
    expect((await sendAs(leaver, "open_site")).reply).toMatchObject({
      view: { room: null, savedGames: [] },
    });
    expect((await sendAs(player, "open_site")).reply).toMatchObject({
      view: { savedGames: [{ code: match.code }] },
    });
  });

  it("does not keep the match open by watching it", async () => {
    const match = await runningMatchOf(["Watch1", "Watch2", "Watch3"]);
    await openRoomTab(match.code, match.tokens[2] ?? "");
    await expect.poll(async () => isEveryoneAwayIn(match.id)).toBe(false);

    await leave(match, 2);

    expect(await isEveryoneAwayIn(match.id)).toBe(true);
    await closeWhileAway(match.id);
    expect(await savedRoomRow(match.id)).toMatchObject({ state: "saved" });
  });

  it("is no longer asked in a vote, which can close the match", async () => {
    const match = await runningMatchOf(["Asked1", "Asked2", "Asked3"]);
    const { code, id, tokens } = match;
    for (const token of tokens) {
      await openRoomTab(code, token);
    }
    await sendAs(tokens[0] ?? "", "call_close_vote", { code });
    await sendAs(tokens[1] ?? "", "answer_close_vote", { code, answer: "yes" });
    expect(await savedRoomRow(id)).toMatchObject({ state: "running" });

    await leave(match, 2);

    expect(await savedRoomRow(id)).toMatchObject({ state: "saved" });
    expect(await unfinishedPlayersOf(id)).toEqual(["Asked1", "Asked2"]);
  });

  it("cannot make a vote pass whose minute is over", async () => {
    const match = await runningMatchOf(["Overdue1", "Overdue2", "Overdue3"]);
    const { code, id, tokens } = match;
    for (const token of tokens) {
      await openRoomTab(code, token);
    }
    await sendAs(tokens[0] ?? "", "call_close_vote", { code });
    await sendAs(tokens[1] ?? "", "answer_close_vote", { code, answer: "yes" });
    vi.spyOn(Date, "now").mockReturnValue(Date.now() + VOTE_LASTS_MS);
    onTestFinished(() => {
      vi.restoreAllMocks();
    });

    await leave(match, 2);

    expect(await savedRoomRow(id)).toMatchObject({ state: "running" });
    expect(await unfinishedPlayersOf(id)).toEqual(["Overdue1", "Overdue2"]);
  });

  it("is not told of a vote the others see", async () => {
    const match = await runningMatchOf(["Votes1", "Votes2", "Votes3"]);
    const { code, tokens } = match;
    await leave(match, 2);
    const playersTab = await openRoomTab(code, tokens[1] ?? "");
    const leaversTab = await openRoomTab(code, tokens[2] ?? "");

    await sendAs(tokens[0] ?? "", "call_close_vote", { code });

    await expect.poll(() => JSON.stringify(playersTab.received)).toContain('"calledBy":"Votes1"');
    await sendAs(tokens[2] ?? "", "open_site");
    expect(JSON.stringify(leaversTab.received)).not.toContain('"calledBy":"Votes1"');
  });

  it("sees nothing of the match by connecting again after leaving its room", async () => {
    const match = await runningMatchOf(["Back1", "Back2", "Back3"]);
    const [, , leaver = ""] = match.tokens;
    await leave(match, 2);
    await sendAs(leaver, "leave_room", { code: match.code });

    const tab = await openRoomTab(match.code, leaver);

    expect(await tab.closed).toBe(LEFT_ROOM);
    expect(tab.received).toEqual([rejectedReply("not_in_room")]);
  });

  it("ends the vote they called", async () => {
    const match = await runningMatchOf(["Caller1", "Caller2", "Caller3"]);
    const { code, id, tokens } = match;
    for (const token of tokens) {
      await openRoomTab(code, token);
    }
    await sendAs(tokens[0] ?? "", "call_close_vote", { code });

    await leave(match, 0);

    expect(
      (await sendAs(tokens[1] ?? "", "answer_close_vote", { code, answer: "yes" })).reply,
    ).toEqual(rejectedReply("no_question_open"));
    expect(await savedRoomRow(id)).toMatchObject({ state: "running" });
    expect((await sendAs(tokens[1] ?? "", "call_close_vote", { code })).reply).toMatchObject({
      type: "site_view",
    });
  });
});

describe("leaving a match sent by someone who may not", () => {
  it("is refused and changes nothing", async () => {
    const match = await runningMatchOf(["Hostile1", "Hostile2"]);
    const stranger = await makeGuestToken("Hostile3");
    const ended = await matchEndedOnWaking("Hostile4", "Hostile5");
    const { code } = match;
    const before = await databaseRows();

    const refused = [
      await sendAs(stranger, "leave_match", { code }),
      await sendAs(match.tokens[0] ?? "", "leave_match", { code: "ZZZZZZ" }),
      await sendAs(ended.tokens[0], "leave_match", { code: ended.code }),
    ];
    const { reply } = await sendAs(match.tokens[0] ?? "", "leave_match", { code: 7 });

    expect(refused.map((answer) => answer.reply)).toEqual(
      refused.map(() => rejectedReply("room_not_found")),
    );
    expect(reply).toEqual(rejectedReply("malformed_message"));
    expect(await databaseRows()).toEqual(before);
  });
});

describe("a test match its only person leaves", () => {
  it("ends without a winner, and its room is deleted when they leave it", async () => {
    const { id, code, token } = await testRoomOf("LeavesBots", 3);

    expect(roomOfReply((await sendAs(token, "leave_match", { code })).reply)).toMatchObject({
      state: "ended",
    });

    expect((await savedStateOf(id)).game.winners).toEqual([]);
    await sendAs(token, "leave_room", { code });
    expect(await savedRoomRow(id)).toBeNull();
  });
});
