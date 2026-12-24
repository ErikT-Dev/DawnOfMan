import { evictDurableObject, runDurableObjectAlarm, runInDurableObject } from "cloudflare:test";
import { env } from "cloudflare:workers";
import { describe, expect, it, vi } from "vitest";
import { exportedReplayOf } from "./exportedReplayOf";
import { keepReplay } from "./keepReplay";
import { alarmOf } from "./testing/alarmOf";
import { endOfMatchIn } from "./testing/endOfMatchIn";
import { letTimeAwayPass } from "./testing/letTimeAwayPass";
import { matchEndedOnWaking } from "./testing/matchEndedOnWaking";
import { moveMatchEndBack } from "./testing/moveMatchEndBack";
import { roomIdOf } from "./testing/roomIdOf";
import { startedMatch } from "./testing/startedMatch";
import { tablesIn } from "./testing/tablesIn";
import { watchConsole } from "./testing/watchConsole";

const MINUTE_MS = 60_000;
const AWAY_LASTS_MS = 5 * MINUTE_MS;
const THIRTY_DAYS_MS = 30 * 86_400_000;
const NOTHING_LEFT = { rooms: 0, inRoom: 0, unfinished: 0 };

async function runningRoom(first: string, second: string): Promise<string> {
  const [code] = await startedMatch(first, second);
  return roomIdOf(code);
}

async function savedRoom(first: string, second: string): Promise<string> {
  const id = await runningRoom(first, second);
  await letTimeAwayPass(id, AWAY_LASTS_MS);
  await env.ROOMS.getByName(id).refresh();
  return id;
}

async function wakeWithOlderSave(id: string): Promise<void> {
  const stub = env.ROOMS.getByName(id);
  await runInDurableObject(stub, (instance, { storage }) => {
    storage.sql.exec("UPDATE saved_match SET schema_version = 0");
  });
  await evictDurableObject(stub);
  await stub.connectedAccounts();
}

async function leftInDatabase(id: string): Promise<unknown> {
  return env.DB.prepare(
    `SELECT (SELECT count(*) FROM rooms WHERE id = ?1) AS rooms,
(SELECT count(*) FROM accounts WHERE room_id = ?1) AS inRoom,
(SELECT count(*) FROM unfinished_matches WHERE room_id = ?1) AS unfinished`,
  )
    .bind(id)
    .first();
}

async function keepEarlierMatch(id: string): Promise<string | null> {
  return runInDurableObject(env.ROOMS.getByName(id), (instance, { storage }) => {
    keepReplay(storage.sql, "EARLYR", Date.now());
    return exportedReplayOf(storage.sql);
  });
}

describe("a room whose save is outdated", () => {
  it("frees its players and empties its storage when its match was running", async () => {
    const id = await runningRoom("OldRunning1", "OldRunning2");
    expect(await leftInDatabase(id)).toEqual({ rooms: 1, inRoom: 2, unfinished: 2 });

    await wakeWithOlderSave(id);

    expect(await leftInDatabase(id)).toEqual(NOTHING_LEFT);
    expect(await tablesIn(id)).toEqual([]);
    expect(await alarmOf(id)).toBeNull();
  });

  it("frees its players and empties its storage when its match was a saved game", async () => {
    const id = await savedRoom("OldSaved1", "OldSaved2");
    expect(await leftInDatabase(id)).toEqual({ rooms: 1, inRoom: 0, unfinished: 2 });

    await wakeWithOlderSave(id);

    expect(await leftInDatabase(id)).toEqual(NOTHING_LEFT);
    expect(await tablesIn(id)).toEqual([]);
    expect(await alarmOf(id)).toBeNull();
  });

  it("keeps the record of an earlier match when a later one was running", async () => {
    const id = await runningRoom("OldRematch1", "OldRematch2");
    const earlier = await keepEarlierMatch(id);

    await wakeWithOlderSave(id);

    expect(await leftInDatabase(id)).toEqual(NOTHING_LEFT);
    expect(await tablesIn(id)).toEqual(["match_replays"]);
    expect(await env.ROOMS.getByName(id).replay()).toBe(earlier);
  });

  it("keeps the record of its ended match until its 30 days are over", async () => {
    const { id } = await matchEndedOnWaking("OldEnded1", "OldEnded2");
    const endedAt = await endOfMatchIn(id);

    await wakeWithOlderSave(id);

    expect(await leftInDatabase(id)).toEqual(NOTHING_LEFT);
    expect(await tablesIn(id)).toEqual(["match_replays"]);
    expect(await alarmOf(id)).toBe(endedAt + THIRTY_DAYS_MS);
    expect(await endOfMatchIn(id)).toBe(endedAt);

    await moveMatchEndBack(id, THIRTY_DAYS_MS);
    await runDurableObjectAlarm(env.ROOMS.getByName(id));

    expect(await endOfMatchIn(id)).toBe(0);
    expect(await tablesIn(id)).toEqual([]);
    expect(await alarmOf(id)).toBeNull();
  });

  it("is emptied by its next alarm when the database was away", async () => {
    const id = await runningRoom("OldNoData1", "OldNoData2");
    const linesLogged = watchConsole();
    const failing = vi.spyOn(env.DB, "batch").mockRejectedValue(new Error("away"));

    await wakeWithOlderSave(id);

    expect(linesLogged().length).toBeGreaterThan(0);
    failing.mockRestore();
    expect(await leftInDatabase(id)).toEqual({ rooms: 1, inRoom: 2, unfinished: 2 });
    expect(await tablesIn(id)).toContain("saved_match");
    expect(await alarmOf(id)).toBeGreaterThan(Date.now());
    expect(await alarmOf(id)).toBeLessThanOrEqual(Date.now() + MINUTE_MS);

    await runDurableObjectAlarm(env.ROOMS.getByName(id));

    expect(await leftInDatabase(id)).toEqual(NOTHING_LEFT);
    expect(await tablesIn(id)).toEqual([]);
    expect(await alarmOf(id)).toBeNull();
  });
});
