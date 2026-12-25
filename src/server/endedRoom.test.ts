import { runDurableObjectAlarm, runInDurableObject } from "cloudflare:test";
import { env, exports } from "cloudflare:workers";
import { describe, expect, it, vi } from "vitest";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { CREATE_CHAT_TABLES } from "./CREATE_CHAT_TABLES";
import { alarmOf } from "./testing/alarmOf";
import { databaseRows } from "./testing/databaseRows";
import { databaseRowsUsedBy } from "./testing/databaseRowsUsedBy";
import { giveLastTurn } from "./testing/giveLastTurn";
import { matchEndedOnWaking } from "./testing/matchEndedOnWaking";
import { matchInItsLastTurn } from "./testing/matchInItsLastTurn";
import { matchRecordsOf } from "./testing/matchRecordsOf";
import { playersIn } from "./testing/playersIn";
import { rejectedReply } from "./testing/rejectedReply";
import { roomOfReply } from "./testing/roomOfReply";
import { ROWS_WRITTEN_PER_MATCH_END } from "./testing/ROWS_WRITTEN_PER_MATCH_END";
import { runningMatchOf } from "./testing/runningMatchOf";
import { sendAs } from "./testing/sendAs";
import { waitingRoom } from "./testing/waitingRoom";
import { watchConsole } from "./testing/watchConsole";

const DAY_MS = 86_400_000;
const LEFT_ROOM = 4002;
const END_TURN = { type: "end_turn", actionId: "last", stateVersion: 1 };

type RoomTab = {
  readonly received: ReadonlyArray<unknown>;
  readonly send: (message: Readonly<Record<string, unknown>>) => void;
  readonly closed: Promise<number>;
  readonly close: () => void;
};

type LastTurn = Awaited<ReturnType<typeof matchInItsLastTurn>>;
type EndedRoom = LastTurn & { readonly tabs: readonly [RoomTab, RoomTab] };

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
  return {
    received,
    send: (message) => {
      socket.send(JSON.stringify({ protocolVersion: PROTOCOL_VERSION, token, ...message }));
    },
    closed,
    close: () => {
      socket.close(1000, "done");
    },
  };
}

async function rowOf(id: string): Promise<Record<string, unknown> | null> {
  return env.DB.prepare("SELECT state, ended_at AS endedAt FROM rooms WHERE id = ?")
    .bind(id)
    .first();
}

async function countIn(table: "unfinished_matches" | "replays", id: string): Promise<unknown> {
  return env.DB.prepare(`SELECT count(*) AS count FROM ${table} WHERE room_id = ?`)
    .bind(id)
    .first("count");
}

async function openTabs({ code, tokens }: LastTurn): Promise<readonly [RoomTab, RoomTab]> {
  return [await openRoomTab(code, tokens[0]), await openRoomTab(code, tokens[1])];
}

async function endedRoom(first: string, second: string): Promise<EndedRoom> {
  const match = await matchInItsLastTurn(first, second);
  const tabs = await openTabs(match);
  tabs[1].send(END_TURN);
  await expect.poll(() => tabs[0].received.at(-1)).toMatchObject({ room: { state: "ended" } });
  return { ...match, tabs };
}

async function writeChat(id: string): Promise<void> {
  await runInDurableObject(env.ROOMS.getByName(id), (instance, { storage }) => {
    storage.sql.exec(CREATE_CHAT_TABLES);
  });
}

async function hasChat(id: string): Promise<boolean> {
  return runInDurableObject(
    env.ROOMS.getByName(id),
    (instance, { storage }) =>
      storage.sql.exec("SELECT 1 FROM sqlite_master WHERE name LIKE 'chat!_%' ESCAPE '!'").toArray()
        .length > 0,
  );
}

function viewsIn(tab: RoomTab): number {
  return tab.received.filter((message) => JSON.stringify(message).startsWith('{"type":"view"'))
    .length;
}

describe("the end of a room's match", () => {
  it("ends the room, frees its players for other matches and keeps the replay", async () => {
    const match = await matchInItsLastTurn("Ends1", "Ends2");
    const [first, second] = await openTabs(match);

    const { written } = await databaseRowsUsedBy(async () => {
      second.send(END_TURN);
      await expect.poll(() => first.received.at(-1)).toMatchObject({ room: { state: "ended" } });
      await expect.poll(async () => alarmOf(match.id)).toBeGreaterThan(Date.now() + DAY_MS / 2);
    });

    expect(first.received.at(-2)).toMatchObject({ type: "view", view: { winners: [2] } });
    const row = await rowOf(match.id);
    expect(row).toMatchObject({ state: "ended" });
    expect(await alarmOf(match.id)).toBe(Number(row?.["endedAt"]) + DAY_MS);
    expect(await countIn("unfinished_matches", match.id)).toBe(0);
    expect(await countIn("replays", match.id)).toBe(1);
    expect(written).toBeGreaterThanOrEqual(4);
    expect(written).toBeLessThanOrEqual(ROWS_WRITTEN_PER_MATCH_END);
  });

  it("writes few enough rows for 4 players, with a record in the history of each", async () => {
    const names = ["Four1", "Four2", "Four3", "Four4"];
    const { id, code, tokens } = await runningMatchOf(names);
    await giveLastTurn(id, 4);
    const lastName = String((await playersIn(code))[3]);
    const last = await openRoomTab(code, tokens[names.indexOf(lastName)] ?? "");

    const { written } = await databaseRowsUsedBy(async () => {
      last.send(END_TURN);
      await expect.poll(() => last.received.at(-1)).toMatchObject({ room: { state: "ended" } });
      await expect.poll(async () => alarmOf(id)).toBeGreaterThan(Date.now() + DAY_MS / 2);
    });

    expect(await matchRecordsOf(names)).toMatchObject([
      {
        inHistoriesOf: names,
        record: {
          rounds: 30,
          players: [{ seat: 2, result: "won", place: 1, victoryPoints: 5 }, {}, {}, {}],
        },
      },
    ]);
    expect(written).toBe(12);
    expect(written).toBeLessThanOrEqual(ROWS_WRITTEN_PER_MATCH_END);
  });

  it("is noted by the alarm when the database was away", async () => {
    const match = await matchInItsLastTurn("Away1", "Away2");
    const [first, second] = await openTabs(match);
    const linesLogged = watchConsole();
    const failing = vi.spyOn(env.DB, "batch").mockRejectedValue(new Error("away"));

    second.send(END_TURN);
    await expect.poll(() => linesLogged().length).toBeGreaterThan(0);
    failing.mockRestore();
    expect(await rowOf(match.id)).toMatchObject({ state: "running" });
    await expect.poll(async () => alarmOf(match.id)).toBeLessThanOrEqual(Date.now() + 60_000);
    await runDurableObjectAlarm(env.ROOMS.getByName(match.id));

    expect(await rowOf(match.id)).toMatchObject({ state: "ended" });
    await expect.poll(() => first.received.at(-1)).toMatchObject({ room: { state: "ended" } });
    const replays = await runInDurableObject(
      env.ROOMS.getByName(match.id),
      (instance, { storage }) => storage.sql.exec("SELECT code FROM match_replays").toArray(),
    );
    expect(replays).toEqual([{ code: match.code }]);
  });

  it("is noted when a room wakes whose match ended before rooms could end", async () => {
    const { id } = await matchEndedOnWaking("Older1", "Older2");

    expect(await countIn("replays", id)).toBe(1);
  });
});

describe("a room whose match has ended", () => {
  it("lets a player leave for good and still names both tribes to the other", async () => {
    const { code, names, tokens, tabs } = await endedRoom("Leaver1", "Stayer1");

    const { reply } = await sendAs(tokens[0], "leave_room", { code });

    expect(reply).toMatchObject({ type: "site_view", view: { room: null } });
    expect(await tabs[0].closed).toBe(LEFT_ROOM);
    await expect
      .poll(() => tabs[1].received.at(-1))
      .toMatchObject({
        room: { players: [{ username: names[1] }] },
      });
    expect(roomOfReply((await sendAs(tokens[1], "open_site")).reply).matchPlayers).toEqual(names);
    const again = await openRoomTab(code, tokens[0]);
    expect(await again.closed).toBe(LEFT_ROOM);
    expect(again.received).toEqual([rejectedReply("not_in_room")]);
  });

  it("is deleted with its chat when the last player leaves, but not its replay", async () => {
    const { id, code, tokens } = await endedRoom("Last1", "Last2");
    await writeChat(id);

    await sendAs(tokens[0], "leave_room", { code });
    expect(await hasChat(id)).toBe(true);
    await sendAs(tokens[1], "leave_room", { code });

    expect(await rowOf(id)).toBeNull();
    expect(await hasChat(id)).toBe(false);
    expect(await env.ROOMS.getByName(id).replay()).not.toBeNull();
    expect(await countIn("replays", id)).toBe(1);
  });

  it("is deleted by its alarm 24 hours after the end, which frees its players", async () => {
    const { id, tokens, tabs } = await endedRoom("Day1", "Day2");
    await writeChat(id);
    await env.DB.prepare("UPDATE rooms SET ended_at = ended_at - ?1 WHERE id = ?2")
      .bind(DAY_MS, id)
      .run();

    await runDurableObjectAlarm(env.ROOMS.getByName(id));

    expect(await Promise.all(tabs.map(async ({ closed }) => closed))).toEqual([
      LEFT_ROOM,
      LEFT_ROOM,
    ]);
    expect(await rowOf(id)).toBeNull();
    expect(await hasChat(id)).toBe(false);
    expect((await sendAs(tokens[0], "open_site")).reply).toMatchObject({ view: { room: null } });
  });

  it("shows a player who comes back the room and the end of the match", async () => {
    const { code, tokens } = await endedRoom("Back1", "Back2");

    const tab = await openRoomTab(code, tokens[0]);

    await expect.poll(() => viewsIn(tab)).toBe(1);
    expect(tab.received[0]).toMatchObject({ type: "room_view", room: { state: "ended" } });
  });

  it("loses a guest who logs out", async () => {
    const { code, names, tokens } = await endedRoom("OutEnd1", "OutEnd2");

    await sendAs(tokens[0], "log_out");

    expect(await playersIn(code)).toEqual([names[1]]);
  });
});

describe("a player in the room of an ended match", () => {
  it("stays in it when joining another room is refused", async () => {
    const { tokens } = await endedRoom("Tries1", "Tries2");
    const [owner = ""] = await waitingRoom(2, ["Full1", "Full2"]);
    const { code } = roomOfReply((await sendAs(owner, "open_site")).reply);
    const before = await databaseRows();

    expect((await sendAs(tokens[0], "join_room", { code })).reply).toEqual(
      rejectedReply("room_full"),
    );
    expect((await sendAs(tokens[0], "join_room", { code: "ZZZZZZ" })).reply).toEqual(
      rejectedReply("room_not_found"),
    );
    expect(await databaseRows()).toEqual(before);
  });

  it("leaves it by creating or joining another room, and the last one closes it", async () => {
    const { id, code, names, tokens, tabs } = await endedRoom("Moves1", "Moves2");

    const created = await sendAs(tokens[0], "create_room", { isPublic: false, size: 3 });
    expect(roomOfReply(created.reply)).toMatchObject({ state: "waiting", players: [names[0]] });
    expect(await tabs[0].closed).toBe(LEFT_ROOM);
    expect(await playersIn(code)).toEqual([names[1]]);
    const joined = await sendAs(tokens[1], "join_room", { code: roomOfReply(created.reply).code });

    expect(roomOfReply(joined.reply).players).toEqual(names);
    expect(await rowOf(id)).toBeNull();
  });
});
