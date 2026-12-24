import { runDurableObjectAlarm, runInDurableObject } from "cloudflare:test";
import { env, exports } from "cloudflare:workers";
import { describe, expect, it } from "vitest";
import { alarmOf } from "./testing/alarmOf";
import { matchEndedOnWaking } from "./testing/matchEndedOnWaking";
import { roomOfReply } from "./testing/roomOfReply";
import { sendAs } from "./testing/sendAs";
import { waitingRoom } from "./testing/waitingRoom";

const THIRTY_DAYS_MS = 30 * 86_400_000;
const NOT_FOUND = 404;

async function requestReplay(code: string, secret = env.SITE_SECRET): Promise<Response> {
  return exports.default.fetch(`https://dawn-of-man.test/site/room-codes/${code}/replay`, {
    headers: { Authorization: `Bearer ${secret}` },
  });
}

async function closedRoom(
  first: string,
  second: string,
): Promise<{ readonly id: string; readonly code: string }> {
  const { id, code, tokens } = await matchEndedOnWaking(first, second);
  await sendAs(tokens[0], "leave_room", { code });
  await sendAs(tokens[1], "leave_room", { code });
  return { id, code };
}

async function endOf(id: string): Promise<number> {
  return Number(
    await env.DB.prepare("SELECT ended_at FROM replays WHERE room_id = ?")
      .bind(id)
      .first("ended_at"),
  );
}

async function moveEndBack(id: string, byMs: number): Promise<void> {
  await env.DB.prepare("UPDATE replays SET ended_at = ended_at - ?1 WHERE room_id = ?2")
    .bind(byMs, id)
    .run();
  await runInDurableObject(env.ROOMS.getByName(id), (instance, { storage }) => {
    storage.sql.exec("UPDATE match_replays SET ended_at = ended_at - ?", byMs);
  });
}

async function tablesIn(id: string): Promise<ReadonlyArray<unknown>> {
  return runInDurableObject(env.ROOMS.getByName(id), (instance, { storage }) =>
    storage.sql
      .exec("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT GLOB '_cf_*'")
      .toArray()
      .map(({ name }) => name),
  );
}

describe("the replay record of an ended match", () => {
  it("is all that is left of a deleted room, until 30 days after the match ended", async () => {
    const { id, code } = await closedRoom("Kept1", "Kept2");

    expect(await tablesIn(id)).toEqual(["match_replays"]);
    expect(await alarmOf(id)).toBe((await endOf(id)) + THIRTY_DAYS_MS);
    expect(await (await requestReplay(code)).json()).toMatchObject({
      actionLog: [{ actionId: "last", action: { type: "end_turn", by: 2 } }],
    });
    expect((await requestReplay(code, "not-the-secret")).status).toBe(NOT_FOUND);

    await moveEndBack(id, THIRTY_DAYS_MS);
    await runDurableObjectAlarm(env.ROOMS.getByName(id));

    expect((await requestReplay(code)).status).toBe(NOT_FOUND);
    expect(await endOf(id)).toBe(0);
    expect(await tablesIn(id)).toEqual([]);
    expect(await alarmOf(id)).toBeNull();
  });

  it("is found by its code when a newer room waits with the same code", async () => {
    const older = await closedRoom("First1", "First2");
    const newer = await closedRoom("Newer1", "Newer2");
    await moveEndBack(older.id, 1000);
    await env.DB.prepare("UPDATE replays SET code = ?1 WHERE room_id = ?2")
      .bind(older.code, newer.id)
      .run();
    const [owner = ""] = await waitingRoom(3, ["Waits1", "Waits2"]);
    const waiting = roomOfReply((await sendAs(owner, "open_site")).reply);
    await env.DB.prepare("UPDATE rooms SET code = ?1 WHERE code = ?2")
      .bind(older.code, waiting.code)
      .run();

    const exported = await (await requestReplay(older.code)).text();

    expect(exported).toBe(await env.ROOMS.getByName(newer.id).replay());
    expect(exported).not.toBe(await env.ROOMS.getByName(older.id).replay());
  });
});
