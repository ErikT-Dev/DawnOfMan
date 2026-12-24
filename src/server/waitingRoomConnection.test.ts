import { runDurableObjectAlarm, runInDurableObject } from "cloudflare:test";
import { env, exports } from "cloudflare:workers";
import { describe, expect, it, vi } from "vitest";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { alarmOf } from "./testing/alarmOf";
import { databaseRows } from "./testing/databaseRows";
import { makeGuestToken } from "./testing/makeGuestToken";
import { playersIn } from "./testing/playersIn";
import { rejectedReply } from "./testing/rejectedReply";
import { roomIdOf } from "./testing/roomIdOf";
import { roomOfReply } from "./testing/roomOfReply";
import { sendAs } from "./testing/sendAs";
import { waitingRoom } from "./testing/waitingRoom";
import { watchConsole } from "./testing/watchConsole";
import worker from "./worker";

const LEFT_ROOM = 4002;
const START_NOT_ACCEPTED = 4003;
const LOGGED_OUT = 4001;
const OPENED_ELSEWHERE = 4004;
const AWAY_MS = 10_000;
const QUESTION_MS = 20_000;

type RoomTab = {
  readonly received: ReadonlyArray<unknown>;
  readonly send: (message: Readonly<Record<string, unknown>>) => void;
  readonly closed: Promise<number>;
  readonly close: () => void;
};

type OpenRoom = {
  readonly id: string;
  readonly code: string;
  readonly tokens: ReadonlyArray<string>;
  readonly tabs: ReadonlyArray<RoomTab>;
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

async function openRoom(size: number, names: ReadonlyArray<string>): Promise<OpenRoom> {
  const tokens = await waitingRoom(size, names);
  const { code } = roomOfReply((await sendAs(tokens[0] ?? "", "open_site")).reply);
  const id = await roomIdOf(code);
  const tabs = await Promise.all(tokens.map(async (token) => openRoomTab(code, token)));
  return { id, code, tokens, tabs };
}

async function awayCount(id: string): Promise<number> {
  return runInDurableObject(env.ROOMS.getByName(id), (instance, state) =>
    Number(state.storage.sql.exec("SELECT count(*) AS away FROM away_players").one()["away"]),
  );
}

async function moveAbsencesBack(id: string, byMs: number): Promise<void> {
  await runInDurableObject(env.ROOMS.getByName(id), (instance, state) => {
    state.storage.sql.exec("UPDATE away_players SET away_at = away_at - ?", byMs);
  });
}

async function moveQuestionBack(code: string, byMs: number): Promise<void> {
  await env.DB.prepare("UPDATE rooms SET asked_at = asked_at - ?1 WHERE code = ?2")
    .bind(byMs, code)
    .run();
}

function roomView(room: Readonly<Record<string, unknown>>): object {
  return { type: "room_view", room };
}

describe("a waiting room's connection", () => {
  it("shows the room on connect and again after every change, without account ids", async () => {
    const { id, code, tokens, tabs } = await openRoom(3, ["Look1", "Look2"]);
    const [first] = tabs;
    const joiner = await makeGuestToken("Look3");

    await sendAs(joiner, "join_room", { code });
    await sendAs(tokens[1] ?? "", "answer_start", { answer: "yes" });

    await expect
      .poll(() => first?.received.at(-1))
      .toMatchObject(
        roomView({
          code,
          state: "waiting",
          players: [
            { username: "Look1", isYou: true, isOwner: true, hasAccepted: false },
            { username: "Look2", isYou: false, isOwner: false, hasAccepted: true },
            { username: "Look3", isYou: false, isOwner: false, hasAccepted: false },
          ],
        }),
      );
    expect(first?.received).toHaveLength(4);
    const { results } = await env.DB.prepare("SELECT id FROM accounts").all();
    const shown = JSON.stringify(first?.received);
    expect(results.filter((row) => shown.includes(String(row["id"])))).toEqual([]);
    expect(shown).not.toContain(id);
  });

  it("answers a resync with the room, and refuses everything else", async () => {
    const { tabs } = await openRoom(3, ["Sync1"]);
    const [tab] = tabs;
    const before = await databaseRows();

    tab?.send({ type: "resync" });
    await expect.poll(() => tab?.received.length).toBe(4);
    tab?.send({ type: "resync", token: "f".repeat(64) });
    tab?.send({ type: "end_turn", actionId: "early", stateVersion: 0 });
    tab?.send({ type: "send_chat" });

    await expect.poll(() => tab?.received.length).toBe(7);
    expect(tab?.received.slice(2)).toMatchObject([
      roomView({ state: "waiting" }),
      { type: "chat_history", messages: [], muted: [] },
      { type: "rejected", reason: "invalid_token" },
      { type: "rejected", reason: "unknown_action", actionId: "early" },
      { type: "rejected", reason: "malformed_message" },
    ]);
    expect(await databaseRows()).toEqual(before);
  });

  it("turns away a player who is not in the room and shows them nothing of it", async () => {
    const { code } = await openRoom(3, ["Host1"]);
    const before = await databaseRows();

    const outsider = await openRoomTab(code, await makeGuestToken("Outsider1"));

    expect(await outsider.closed).toBe(LEFT_ROOM);
    expect(outsider.received).toEqual([rejectedReply("not_in_room")]);
    expect((await databaseRows()).slice(1, 2)).toEqual(before.slice(1, 2));
  });

  it("closes the connection of a player who leaves", async () => {
    const { code, tokens, tabs } = await openRoom(3, ["Leaves1", "Leaves2"]);

    await sendAs(tokens[1] ?? "", "leave_room", { code });

    expect(await tabs[1]?.closed).toBe(LEFT_ROOM);
  });

  it("goes on into the match when everybody accepts", async () => {
    const { id, tokens, tabs } = await openRoom(2, ["Into1", "Into2"]);

    for (const token of tokens) {
      await sendAs(token, "answer_start", { answer: "yes" });
    }

    for (const tab of tabs) {
      await expect.poll(() => tab.received.at(-1)).toMatchObject(roomView({ state: "running" }));
      expect(tab.received.filter((message) => isView(message))).toHaveLength(1);
    }
    expect(await alarmOf(id)).toBeGreaterThan(Date.now() + QUESTION_MS);
  });

  it("closes at once when the player's login ends and empties the place of a guest", async () => {
    const { code, tokens, tabs } = await openRoom(3, ["Out1", "Out2"]);

    await sendAs(tokens[1] ?? "", "log_out");

    expect(await tabs[1]?.closed).toBe(LOGGED_OUT);
    await expect
      .poll(() => tabs[0]?.received.at(-1))
      .toMatchObject(roomView({ players: [{ username: "Out1" }] }));
    expect(await playersIn(code)).toEqual(["Out1"]);
  });
});

function isView(message: unknown): boolean {
  return (
    typeof message === "object" && message !== null && "type" in message && message.type === "view"
  );
}

describe("a player away from a waiting room", () => {
  it("keeps the place for 10 seconds from joining, and longer once connected", async () => {
    const { id, code, tabs } = await openRoom(4, ["Here1"]);
    expect(await alarmOf(id)).toBeNull();
    const joiner = await makeGuestToken("Here2");
    const joinedAt = Date.now();

    await sendAs(joiner, "join_room", { code });

    const alarm = (await alarmOf(id)) ?? 0;
    expect(alarm).toBeGreaterThanOrEqual(joinedAt + AWAY_MS);
    expect(alarm).toBeLessThanOrEqual(Date.now() + AWAY_MS);
    await openRoomTab(code, joiner);
    expect(await alarmOf(id)).toBeNull();
    expect(await awayCount(id)).toBe(0);
    tabs[0]?.close();
    await expect.poll(async () => alarmOf(id)).not.toBeNull();
    expect(await playersIn(code)).toEqual(["Here1", "Here2"]);
  });

  it("is removed by the alarm without a rejoin wait", async () => {
    const { id, code, tokens, tabs } = await openRoom(2, ["Gone1", "Gone2"]);
    tabs[1]?.close();
    await expect.poll(async () => awayCount(id)).toBe(1);
    await moveAbsencesBack(id, AWAY_MS);

    await runDurableObjectAlarm(env.ROOMS.getByName(id));

    expect(await playersIn(code)).toEqual(["Gone1"]);
    await expect
      .poll(() => tabs[0]?.received.at(-1))
      .toMatchObject(roomView({ players: [{ username: "Gone1" }], startQuestionEndsAt: null }));
    const back = await sendAs(tokens[1] ?? "", "join_room", { code });
    expect(roomOfReply(back.reply).players).toEqual(["Gone1", "Gone2"]);
  });

  it("stays when the room moves to a second tab, which closes the first", async () => {
    const { id, code, tokens, tabs } = await openRoom(3, ["Twice1"]);
    await openRoomTab(code, tokens[0] ?? "");

    expect(await tabs[0]?.closed).toBe(OPENED_ELSEWHERE);
    await env.ROOMS.getByName(id).refresh();

    expect(await alarmOf(id)).toBeNull();
  });

  it("leaves nothing of a room behind when the last one is removed", async () => {
    const { id, code, tabs } = await openRoom(3, ["Last1"]);
    tabs[0]?.close();
    await expect.poll(async () => awayCount(id)).toBe(1);
    await moveAbsencesBack(id, AWAY_MS);

    await runDurableObjectAlarm(env.ROOMS.getByName(id));

    expect(await playersIn(code)).toEqual([]);
    expect(await alarmOf(id)).toBeNull();
    const tables = await runInDurableObject(env.ROOMS.getByName(id), (instance, state) =>
      state.storage.sql
        .exec("SELECT name FROM sqlite_master WHERE name = 'away_players'")
        .toArray(),
    );
    expect(tables).toEqual([]);
  });
});

describe("a start question that runs out", () => {
  it("removes those who did not accept, with a rejoin wait and a close code of its own", async () => {
    const { id, code, tokens, tabs } = await openRoom(3, ["Slow1", "Slow2", "Slow3"]);
    await sendAs(tokens[1] ?? "", "answer_start", { answer: "yes" });
    await moveQuestionBack(code, QUESTION_MS);

    await runDurableObjectAlarm(env.ROOMS.getByName(id));

    expect(await playersIn(code)).toEqual(["Slow2"]);
    expect(await tabs[0]?.closed).toBe(START_NOT_ACCEPTED);
    expect(await tabs[2]?.closed).toBe(START_NOT_ACCEPTED);
    expect((await sendAs(tokens[0] ?? "", "join_room", { code })).reply).toEqual(
      rejectedReply("rejoin_wait"),
    );
  });

  it("removes nobody when a player's 10 seconds away ended before it", async () => {
    const { id, code, tabs } = await openRoom(2, ["Late1", "Late2"]);
    tabs[1]?.close();
    await expect.poll(async () => awayCount(id)).toBe(1);
    await moveAbsencesBack(id, QUESTION_MS);
    await moveQuestionBack(code, QUESTION_MS);

    await runDurableObjectAlarm(env.ROOMS.getByName(id));

    expect(await playersIn(code)).toEqual(["Late1"]);
    const waits = await env.DB.prepare("SELECT * FROM rejoin_waits WHERE room_id = ?")
      .bind(id)
      .all();
    expect(waits.results).toEqual([]);
  });

  it("is opened for a full room that was never asked", async () => {
    const { id, code, tabs } = await openRoom(2, ["Unasked1", "Unasked2"]);
    await env.DB.prepare("UPDATE rooms SET asked_at = NULL WHERE code = ?").bind(code).run();
    const alarmBefore = await alarmOf(id);

    tabs[0]?.send({ type: "resync" });

    await expect.poll(async () => alarmOf(id)).not.toBe(alarmBefore);
    await expect
      .poll(() => tabs[1]?.received.at(-1))
      .toMatchObject(roomView({ startQuestionEndsAt: await alarmOf(id) }));
    expect(await alarmOf(id)).toBeGreaterThan(Date.now());
  });

  it("finishes a start that stopped halfway instead of removing anyone", async () => {
    const { id, code, tabs } = await openRoom(2, ["Half1", "Half2"]);
    await env.DB.prepare(
      `UPDATE rooms SET state = 'running', asked_at = NULL, accepted = (
SELECT json_group_array(value ->> 'account') FROM json_each(rooms.players)) WHERE code = ?`,
    )
      .bind(code)
      .run();

    await runDurableObjectAlarm(env.ROOMS.getByName(id));

    await expect.poll(() => tabs[0]?.received.at(-1)).toMatchObject(roomView({ state: "running" }));
    expect(await env.ROOMS.getByName(id).replay()).not.toBeNull();
  });
});

describe("a waiting room that was not told of a change", () => {
  it("is found by the daily cleanup and loses the players who never connected", async () => {
    const [token = ""] = await waitingRoom(3, ["Forgotten1"]);
    const { code } = roomOfReply((await sendAs(token, "open_site")).reply);
    const id = await roomIdOf(code);
    await runInDurableObject(env.ROOMS.getByName(id), async (instance, state) => {
      await state.storage.deleteAll();
    });
    expect(await alarmOf(id)).toBeNull();

    await worker.scheduled({ scheduledTime: Date.now(), cron: "", noRetry: () => undefined }, env);

    expect(await alarmOf(id)).not.toBeNull();
  });

  it("does not fail the change, and tries again when it cannot read its row", async () => {
    const { id, tabs } = await openRoom(3, ["Retry1"]);
    const linesLogged = watchConsole();
    const failing = vi.spyOn(env.DB, "prepare").mockImplementation(() => {
      throw new Error("the database is away");
    });
    tabs[0]?.close();
    await expect.poll(() => linesLogged().length).toBeGreaterThan(0);
    failing.mockRestore();

    await expect.poll(async () => alarmOf(id)).not.toBeNull();
    await runDurableObjectAlarm(env.ROOMS.getByName(id));

    expect(await awayCount(id)).toBe(1);
  });
});
