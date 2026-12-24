import { evictDurableObject, runDurableObjectAlarm, runInDurableObject } from "cloudflare:test";
import { env, exports } from "cloudflare:workers";
import * as v from "valibot";
import { describe, expect, it, vi } from "vitest";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { readMatchRow } from "./readMatchRow";
import type { SavedRoomState } from "./SavedRoomState";
import { alarmOf } from "./testing/alarmOf";
import { makeGuestToken } from "./testing/makeGuestToken";
import { migrationQuery } from "./testing/migrationQuery";
import { rejectedReply } from "./testing/rejectedReply";
import { roomIdOf } from "./testing/roomIdOf";
import { roomOfReply } from "./testing/roomOfReply";
import { sendAs } from "./testing/sendAs";
import { startedMatch } from "./testing/startedMatch";
import { watchConsole } from "./testing/watchConsole";

const MINUTE_MS = 60_000;
const AWAY_LASTS_MS = 5 * MINUTE_MS;
const MATCH_CLOSED = 4006;
const LEFT_ROOM = 4002;
const AWAY_ROWS_SCHEMA = v.array(v.object({ awayAt: v.number() }));

type StartedMatch = { readonly id: string; readonly code: string; readonly token: string };

type RoomTab = {
  readonly received: ReadonlyArray<unknown>;
  readonly closed: Promise<number>;
  readonly close: () => void;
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
    closed,
    close: () => {
      socket.close(1000, "done");
    },
  };
}

async function matchOf(first: string, second: string): Promise<StartedMatch> {
  const [code, token] = await startedMatch(first, second);
  return { id: await roomIdOf(code), code, token };
}

async function awaySince(id: string): Promise<number | null> {
  return runInDurableObject(env.ROOMS.getByName(id), (instance, { storage }) => {
    const rows = storage.sql.exec("SELECT away_at AS awayAt FROM everyone_away").toArray();
    return v.parse(AWAY_ROWS_SCHEMA, rows)[0]?.awayAt ?? null;
  });
}

async function savedStateOf(id: string): Promise<SavedRoomState> {
  return runInDurableObject(
    env.ROOMS.getByName(id),
    (instance, { storage }) => readMatchRow(storage.sql).state,
  );
}

async function letTimeAwayPass(id: string, byMs: number): Promise<void> {
  const stub = env.ROOMS.getByName(id);
  await runInDurableObject(stub, (instance, { storage }) => {
    storage.sql.exec("UPDATE everyone_away SET away_at = away_at - ?", byMs);
  });
  await evictDurableObject(stub);
}

async function letTimePass(id: string, byMs: number): Promise<void> {
  await runInDurableObject(env.ROOMS.getByName(id), (instance, { storage }) => {
    storage.sql.exec(
      `UPDATE saved_match SET state = json_set(state, '$.game.turnClock.runningSince',
state ->> '$.game.turnClock.runningSince' - ?)`,
      byMs,
    );
  });
  await letTimeAwayPass(id, byMs);
}

async function rowOf(id: string): Promise<Record<string, unknown> | null> {
  return env.DB.prepare(
    `SELECT state, players, json_array_length(match_players) AS matchPlayers,
closed_at AS closedAt, round,
(SELECT count(*) FROM accounts WHERE room_id = rooms.id) AS inRoom
FROM rooms WHERE id = ?`,
  )
    .bind(id)
    .first();
}

async function pointsIn(id: string): Promise<Readonly<Record<string, unknown>>> {
  const { results } = await env.DB.prepare(
    "SELECT account_id AS account, victory_points AS points FROM unfinished_matches WHERE room_id = ?",
  )
    .bind(id)
    .all();
  return Object.fromEntries(results.map((row) => [String(row["account"]), row["points"]]));
}

async function testRoomOf(name: string): Promise<StartedMatch> {
  const token = await makeGuestToken(name);
  await exports.default.fetch("https://dawn-of-man.test/site/test-rooms", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.SITE_SECRET}` },
    body: JSON.stringify({
      type: "create_test_room",
      protocolVersion: PROTOCOL_VERSION,
      token,
      size: 2,
    }),
  });
  const { code } = roomOfReply((await sendAs(token, "open_site")).reply);
  return { id: await roomIdOf(code), code, token };
}

describe("a match whose players are all away", () => {
  it("closes by its alarm after 5 minutes and becomes a saved game of its players", async () => {
    const { id, token } = await matchOf("Closes1", "Closes2");
    const since = (await awaySince(id)) ?? 0;
    await runInDurableObject(env.ROOMS.getByName(id), (instance, { storage }) => {
      storage.sql.exec(
        `UPDATE saved_match SET state = json_set(state, '$.game.tribes[0].victoryPoints', 7,
'$.game.tribes[1].victoryPoints', 2, '$.game.tribes[1].strength', 4)`,
      );
    });
    const { game: running, players } = await savedStateOf(id);
    await letTimeAwayPass(id, AWAY_LASTS_MS - MINUTE_MS);
    expect(await alarmOf(id)).toBe(since + MINUTE_MS);

    await letTimeAwayPass(id, MINUTE_MS + 1);
    await runDurableObjectAlarm(env.ROOMS.getByName(id));

    const closedAt = since - 1;
    expect(await rowOf(id)).toEqual({
      state: "saved",
      players: "[]",
      matchPlayers: 2,
      closedAt,
      round: 1,
      inRoom: 0,
    });
    expect(await pointsIn(id)).toEqual(
      Object.fromEntries(players.map(({ account, seat }) => [account, seat === 1 ? 7 : 3])),
    );
    const { game: closed } = await savedStateOf(id);
    expect(closed).toMatchObject({ closedAt, turnClock: { runningSince: null } });
    expect(closed.hexes).toEqual(running.hexes);
    expect(await awaySince(id)).toBeNull();
    expect(await alarmOf(id)).toBeNull();
    expect((await sendAs(token, "open_site")).reply).toMatchObject({ view: { room: null } });
    expect(JSON.parse((await env.ROOMS.getByName(id).replay()) ?? "null")).toMatchObject({
      actionLog: [
        { actionId: `server:close-${String(closedAt)}`, action: { type: "close_match" } },
      ],
    });
  });

  it("closes as of the end of the 5 minutes when the alarm comes late, after the time-outs before it", async () => {
    const { id } = await matchOf("Late1", "Late2");
    const since = (await awaySince(id)) ?? 0;
    await runInDurableObject(env.ROOMS.getByName(id), (instance, { storage }) => {
      storage.sql.exec(
        `UPDATE saved_match SET state = json_set(state, '$.game.tribes[0].timeBankMs', 1000)`,
      );
    });

    await letTimePass(id, 60 * MINUTE_MS);
    await env.ROOMS.getByName(id).refresh();

    const closedAt = since - 60 * MINUTE_MS + AWAY_LASTS_MS;
    expect(await rowOf(id)).toMatchObject({ state: "saved", closedAt });
    const { game } = await savedStateOf(id);
    expect(game).toMatchObject({ turn: 2, round: 1, closedAt });
    expect(game.turnClock.usedMs).toBeLessThan(AWAY_LASTS_MS);
    expect(game.turnClock.usedMs).toBeGreaterThan(MINUTE_MS);
  });

  it("goes on when one of them is back in time", async () => {
    const { id, code, token } = await matchOf("Returns1", "Returns2");
    await letTimeAwayPass(id, AWAY_LASTS_MS - MINUTE_MS);

    const tab = await openRoomTab(code, token);

    await expect.poll(() => tab.received.length).toBeGreaterThan(0);
    expect(await awaySince(id)).toBeNull();
    expect(await alarmOf(id)).toBeGreaterThan(Date.now() + MINUTE_MS);
    expect(await rowOf(id)).toMatchObject({ state: "running", closedAt: null, inRoom: 2 });

    tab.close();
    await expect.poll(async () => awaySince(id)).toBeGreaterThan(Date.now() - MINUTE_MS);
  });

  it("tells a player who comes back too late that it was closed", async () => {
    const { id, code, token } = await matchOf("TooLate1", "TooLate2");
    await letTimePass(id, AWAY_LASTS_MS);

    const tab = await openRoomTab(code, token);

    expect(await tab.closed).toBe(MATCH_CLOSED);
    expect(tab.received).toEqual([]);
    expect(await rowOf(id)).toMatchObject({ state: "saved" });
    const stranger = await openRoomTab(code, await makeGuestToken("Stranger1"));
    expect(await stranger.closed).toBe(LEFT_ROOM);
    expect(stranger.received).toEqual([rejectedReply("not_in_room")]);
  });

  it("is noted as closed by the next alarm when the database was away", async () => {
    const { id } = await matchOf("NoData1", "NoData2");
    await letTimePass(id, AWAY_LASTS_MS);
    const linesLogged = watchConsole();
    const failing = vi.spyOn(env.DB, "batch").mockRejectedValue(new Error("away"));

    await runDurableObjectAlarm(env.ROOMS.getByName(id));
    expect(linesLogged().length).toBeGreaterThan(0);
    failing.mockRestore();
    expect(await rowOf(id)).toMatchObject({ state: "running", inRoom: 2 });
    expect(await alarmOf(id)).toBeLessThanOrEqual(Date.now() + MINUTE_MS);
    await runDurableObjectAlarm(env.ROOMS.getByName(id));

    expect(await rowOf(id)).toMatchObject({ state: "saved", inRoom: 0 });
  });

  it("keeps its code to itself", async () => {
    const { id, code } = await matchOf("Private1", "Private2");
    await letTimePass(id, AWAY_LASTS_MS);
    await env.ROOMS.getByName(id).refresh();

    const { reply } = await sendAs(await makeGuestToken("Stranger2"), "join_room", { code });

    expect(reply).toEqual(rejectedReply("room_not_found"));
  });
});

describe("a match saved before matches could close", () => {
  it("is read as a match that was never closed", async () => {
    const { id } = await matchOf("Before1", "Before2");
    const stub = env.ROOMS.getByName(id);
    await runInDurableObject(stub, (instance, { storage }) => {
      storage.sql.exec(
        "UPDATE saved_match SET state = json_remove(state, '$.game.closedAt', '$.game.choiceClockUsedMs')",
      );
      storage.sql.exec("DROP TABLE everyone_away");
    });
    await evictDurableObject(stub);

    await env.ROOMS.getByName(id).refresh();

    expect(await savedStateOf(id)).toMatchObject({
      game: { closedAt: null, choiceClockUsedMs: 0 },
    });
    expect(await awaySince(id)).toBeGreaterThan(Date.now() - MINUTE_MS);
    expect(await rowOf(id)).toMatchObject({ state: "running" });
  });
});

describe("a test match", () => {
  it("closes when its person is away, though its bots never are, and does not count toward the 3", async () => {
    const { id, token } = await testRoomOf("TestCloses1");
    await letTimePass(id, AWAY_LASTS_MS);

    await env.ROOMS.getByName(id).refresh();

    expect(await rowOf(id)).toMatchObject({ state: "saved", inRoom: 0, matchPlayers: 2 });
    for (const name of ["Second", "Third"]) {
      const match = await matchOf(`TestCounts${name}1`, `TestCounts${name}2`);
      await env.DB.prepare(
        `INSERT INTO unfinished_matches (account_id, room_id)
SELECT id, ?1 FROM accounts WHERE username = 'TestCloses1'`,
      )
        .bind(match.id)
        .run();
    }
    const { reply } = await sendAs(token, "create_room", { isPublic: false, size: 2 });
    expect(roomOfReply(reply).players).toEqual(["TestCloses1"]);
  });

  it("that ran before the migration gets the row of its person", async () => {
    const { id } = await testRoomOf("TestMigrates1");
    await env.DB.prepare("DELETE FROM unfinished_matches WHERE room_id = ?").bind(id).run();

    await env.DB.prepare(migrationQuery("0010_saved_games.sql", "INSERT")).run();

    expect(Object.values(await pointsIn(id))).toEqual([null]);
  });
});
