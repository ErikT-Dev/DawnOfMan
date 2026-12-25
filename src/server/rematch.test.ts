import { evictDurableObject, runDurableObjectAlarm, runInDurableObject } from "cloudflare:test";
import { env, exports } from "cloudflare:workers";
import { describe, expect, it, onTestFinished, vi } from "vitest";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { alarmOf } from "./testing/alarmOf";
import { databaseRows } from "./testing/databaseRows";
import { databaseRowsUsedBy } from "./testing/databaseRowsUsedBy";
import { giveLastTurn } from "./testing/giveLastTurn";
import { matchEndedOnWaking } from "./testing/matchEndedOnWaking";
import { playersIn } from "./testing/playersIn";
import { watchConsole } from "./testing/watchConsole";

const DAY_MS = 86_400_000;
const QUESTION_LASTS_MS = 20_000;
const ROWS_WRITTEN_PER_MATCH_START = 10;
const ASK = { type: "ask_rematch", actionId: "ask" };
const ACCEPT = { type: "answer_rematch", actionId: "yes", answer: "yes" };
const DECLINE = { type: "answer_rematch", actionId: "no", answer: "no" };

type RoomTab = {
  readonly received: ReadonlyArray<unknown>;
  readonly send: (message: Readonly<Record<string, unknown>>) => void;
  readonly closed: Promise<number>;
};
type EndedMatch = Awaited<ReturnType<typeof matchEndedOnWaking>>;
type EndedRoom = EndedMatch & { readonly tabs: readonly [RoomTab, RoomTab] };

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
    closed,
    send: (message) => {
      socket.send(JSON.stringify({ protocolVersion: PROTOCOL_VERSION, token, ...message }));
    },
  };
}

function hasNewMatch({ received }: RoomTab): boolean {
  return received.some((message) => {
    const text = JSON.stringify(message);
    return text.startsWith('{"type":"view"') && text.includes('"winners":null');
  });
}

async function endedRoom(first: string, second: string): Promise<EndedRoom> {
  const match = await matchEndedOnWaking(first, second);
  const { code, tokens } = match;
  return {
    ...match,
    tabs: [await openRoomTab(code, tokens[0]), await openRoomTab(code, tokens[1])],
  };
}

async function answerTo(
  tab: RoomTab,
  message: Readonly<Record<string, unknown>>,
): Promise<unknown> {
  const actionId = crypto.randomUUID();
  tab.send({ ...message, actionId });
  function isReply(received: unknown): boolean {
    return JSON.stringify(received).includes(`"actionId":"${actionId}"`);
  }
  await expect.poll(() => tab.received.some(isReply)).toBe(true);
  return tab.received.find(isReply);
}

async function rowOf(id: string): Promise<Record<string, unknown> | null> {
  return env.DB.prepare(
    `SELECT state, size, accepted, ended_at AS endedAt, record_id AS recordId, match_players = players AS isMatchPlayersKept,
(SELECT count(*) FROM unfinished_matches WHERE room_id = rooms.id) AS unfinished,
(SELECT count(*) FROM replays WHERE room_id = rooms.id) AS replays FROM rooms WHERE id = ?`,
  )
    .bind(id)
    .first();
}

async function replayOf(id: string): Promise<string | null> {
  return env.ROOMS.getByName(id).replay();
}

describe("a rematch that everyone accepts", () => {
  it("starts a new match with its own replay, and the 24 hours start again at its end", async () => {
    const { id, code, names, tabs } = await endedRoom("Again1", "Again2");
    const firstReplay = await replayOf(id);

    const { written } = await databaseRowsUsedBy(async () => {
      expect(await answerTo(tabs[0], ASK)).toMatchObject({ type: "accepted" });
      expect(await answerTo(tabs[1], ACCEPT)).toMatchObject({ type: "accepted" });
      expect(tabs[0].received.at(-1)).toMatchObject({
        room: { state: "ended", players: [{ hasAccepted: false }, { hasAccepted: true }] },
      });
      expect(await answerTo(tabs[0], ACCEPT)).toMatchObject({ type: "accepted" });
    });

    expect(written).toBeLessThanOrEqual(ROWS_WRITTEN_PER_MATCH_START);
    expect(await rowOf(id)).toEqual({
      state: "running",
      size: 2,
      accepted: "[]",
      endedAt: null,
      recordId: null,
      isMatchPlayersKept: 1,
      unfinished: 2,
      replays: 1,
    });
    expect([...(await playersIn(code))].sort()).toEqual([...names].sort());
    expect(await replayOf(id)).not.toBe(firstReplay);
    expect(hasNewMatch(tabs[1])).toBe(true);

    await giveLastTurn(id);
    const seatTwo = names.indexOf(String((await playersIn(code))[1])) === 0 ? tabs[0] : tabs[1];
    expect(await answerTo(seatTwo, { type: "end_turn", stateVersion: 1 })).toMatchObject({
      type: "accepted",
    });
    await expect.poll(async () => rowOf(id)).toMatchObject({ state: "ended", replays: 2 });

    const endedAt = Number((await rowOf(id))?.["endedAt"]);
    expect(endedAt).toBeGreaterThan(Date.now() - QUESTION_LASTS_MS);
    await expect.poll(async () => alarmOf(id)).toBe(endedAt + DAY_MS);
  });

  it("starts at the next alarm when the database was away for the last yes", async () => {
    const { id, tabs } = await endedRoom("Late1", "Late2");
    await answerTo(tabs[0], ASK);
    await answerTo(tabs[0], ACCEPT);
    const linesLogged = watchConsole();
    const failing = vi.spyOn(env.DB, "batch").mockRejectedValue(new Error("away"));
    expect(await answerTo(tabs[1], ACCEPT)).toMatchObject({ type: "accepted" });
    expect(linesLogged().length).toBeGreaterThan(0);
    failing.mockRestore();
    expect(await rowOf(id)).toMatchObject({ state: "ended" });

    await runDurableObjectAlarm(env.ROOMS.getByName(id));

    expect(await rowOf(id)).toMatchObject({ state: "running", accepted: "[]" });
  });

  it("answers a yes it could not save, so that the player can say yes again", async () => {
    const { id, tabs } = await endedRoom("Lost1", "Lost2");
    await answerTo(tabs[0], ASK);
    await answerTo(tabs[0], ACCEPT);
    const failing = vi.spyOn(env.DB, "prepare").mockImplementation(() => {
      throw new Error("away");
    });
    onTestFinished(() => {
      failing.mockRestore();
    });
    expect(await answerTo(tabs[1], ACCEPT)).toMatchObject({
      type: "rejected",
      reason: "not_saved",
    });
    failing.mockRestore();
    expect(await rowOf(id)).toMatchObject({ state: "ended" });

    expect(await answerTo(tabs[1], ACCEPT)).toMatchObject({ type: "accepted" });

    expect(await rowOf(id)).toMatchObject({ state: "running", accepted: "[]" });
  });

  it("starts when the room slept between the claim in the database and the match", async () => {
    const { id, code, tokens } = await endedRoom("Slept1", "Slept2");
    const firstReplay = await replayOf(id);
    await env.DB.prepare(
      `UPDATE rooms SET state = 'running', ended_at = NULL, match_players = NULL, accepted =
(SELECT json_group_array(place.value ->> 'account') FROM json_each(rooms.players) AS place)
WHERE id = ?`,
    )
      .bind(id)
      .run();
    await evictDurableObject(env.ROOMS.getByName(id), { webSockets: "close" });

    const tab = await openRoomTab(code, tokens[0]);

    await expect.poll(() => hasNewMatch(tab)).toBe(true);
    expect(await rowOf(id)).toMatchObject({ state: "running", accepted: "[]" });
    expect(await replayOf(id)).not.toBe(firstReplay);
  });
});

describe("a rematch that is asked", () => {
  it("lasts 20 seconds, is kept while the room sleeps, and then leaves the room as it was", async () => {
    const { id, tabs } = await endedRoom("Wait1", "Wait2");
    const before = await databaseRows();
    await answerTo(tabs[0], ASK);
    const endsAt = await alarmOf(id);
    expect(tabs[1].received.at(-1)).toMatchObject({ room: { rematchQuestionEndsAt: endsAt } });
    await evictDurableObject(env.ROOMS.getByName(id), { webSockets: "hibernate" });
    expect(await answerTo(tabs[1], ACCEPT)).toMatchObject({ type: "accepted" });

    await runInDurableObject(env.ROOMS.getByName(id), (instance, { storage }) => {
      storage.sql.exec("UPDATE rematch_question SET asked_at = asked_at - ?", QUESTION_LASTS_MS);
    });
    await runDurableObjectAlarm(env.ROOMS.getByName(id));

    expect(await answerTo(tabs[0], ACCEPT)).toMatchObject({ reason: "no_question_open" });
    expect(tabs[1].received.at(-1)).toMatchObject({
      room: { state: "ended", rematchQuestionEndsAt: null, players: [{}, { hasAccepted: false }] },
    });
    expect(await alarmOf(id)).toBeGreaterThan(Date.now() + DAY_MS / 2);
    expect(await databaseRows()).toEqual(before);
  });

  it("ends when a player who accepted declines after all, and can be asked again", async () => {
    const { tabs } = await endedRoom("Mind1", "Mind2");
    await answerTo(tabs[0], ASK);
    await answerTo(tabs[0], ACCEPT);

    expect(await answerTo(tabs[0], ACCEPT)).toMatchObject({ type: "accepted" });
    expect(await answerTo(tabs[0], DECLINE)).toMatchObject({ type: "accepted" });
    expect(await answerTo(tabs[1], ACCEPT)).toMatchObject({ reason: "no_question_open" });
    expect(await answerTo(tabs[1], ASK)).toMatchObject({ type: "accepted" });
  });

  it("cannot be accepted by a player with 3 unfinished matches", async () => {
    const { id, names, tabs } = await endedRoom("Many1", "Many2");
    await env.DB.batch(
      ["a", "b", "c"].flatMap((saved) => [
        env.DB.prepare(
          `INSERT INTO rooms (id, code, size, public, state, players, accepted, created_at)
VALUES (?1, ?1, 2, 0, 'saved', '[]', '[]', 0)`,
        ).bind(`saved-${saved}`),
        env.DB.prepare(
          `INSERT INTO unfinished_matches (account_id, room_id)
SELECT id, ?1 FROM accounts WHERE username = ?2`,
        ).bind(`saved-${saved}`, names[1]),
      ]),
    );
    await answerTo(tabs[0], ASK);
    await answerTo(tabs[0], ACCEPT);

    expect(await answerTo(tabs[1], ACCEPT)).toMatchObject({
      reason: "too_many_unfinished_matches",
    });
    expect(await rowOf(id)).toMatchObject({ state: "ended" });
  });
});

describe("rematch messages a hostile browser sends", () => {
  it("are refused, count as refused messages and change nothing", async () => {
    const { tabs } = await endedRoom("Hostile1", "Hostile2");
    const before = await databaseRows();
    const refusals = [
      { ...ASK, token: "forged" },
      { ...ACCEPT, answer: "maybe" },
      { type: "ask_rematch" },
      ACCEPT,
    ];
    const seen = tabs[0].received.length;
    refusals.forEach(tabs[0].send);

    await expect
      .poll(() => tabs[0].received.slice(seen))
      .toMatchObject([
        { reason: "invalid_token" },
        { reason: "malformed_message" },
        { reason: "malformed_message" },
        { reason: "no_question_open" },
      ]);
    for (let sent = refusals.length; sent < 30; sent += 1) {
      tabs[0].send(ACCEPT);
    }
    expect(await tabs[0].closed).toBe(4005);
    expect(await databaseRows()).toEqual(before);
  });

  it("are refused while the match runs", async () => {
    const { tabs } = await endedRoom("Runs1", "Runs2");
    await answerTo(tabs[0], ASK);
    await answerTo(tabs[0], ACCEPT);
    await answerTo(tabs[1], ACCEPT);

    expect(await answerTo(tabs[0], ASK)).toMatchObject({ reason: "rematch_not_possible" });
    expect(await answerTo(tabs[0], ACCEPT)).toMatchObject({ reason: "no_question_open" });
  });
});
