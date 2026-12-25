import { runDurableObjectAlarm, runInDurableObject } from "cloudflare:test";
import { env } from "cloudflare:workers";
import { describe, expect, it, vi } from "vitest";
import { deleteExpiredSavedGames } from "./deleteExpiredSavedGames";
import { keepReplay } from "./keepReplay";
import { alarmOf } from "./testing/alarmOf";
import { closeWhileAway } from "./testing/closeWhileAway";
import { databaseRowsUsedBy } from "./testing/databaseRowsUsedBy";
import { moveClosingBack } from "./testing/moveClosingBack";
import { rejectedReply } from "./testing/rejectedReply";
import { savedGameOf } from "./testing/savedGameOf";
import { savedRoomRow } from "./testing/savedRoomRow";
import { sendAs } from "./testing/sendAs";
import { tablesIn } from "./testing/tablesIn";
import { testRoomOf } from "./testing/testRoomOf";
import { watchConsole } from "./testing/watchConsole";

const MINUTE_MS = 60_000;
const DAY_MS = 86_400_000;
const SIXTY_DAYS_MS = 60 * DAY_MS;
const THIRTY_DAYS_MS = 30 * DAY_MS;
const NOTHING_LEFT = { row: null, unfinished: 0, tables: [], alarm: null };

async function unfinishedIn(id: string): Promise<number | null> {
  return env.DB.prepare("SELECT count(*) AS found FROM unfinished_matches WHERE room_id = ?")
    .bind(id)
    .first<number>("found");
}

async function leftOf(id: string): Promise<unknown> {
  return {
    row: await savedRoomRow(id),
    unfinished: await unfinishedIn(id),
    tables: await tablesIn(id),
    alarm: await alarmOf(id),
  };
}

describe("the daily deletion of saved games", () => {
  it("deletes one closed 60 days ago with its room's storage, and keeps a newer one", async () => {
    const expired = await savedGameOf(["Expired1", "Expired2"]);
    const newer = await savedGameOf(["Newer1", "Newer2"]);
    await moveClosingBack(expired.id, SIXTY_DAYS_MS);
    await moveClosingBack(newer.id, SIXTY_DAYS_MS - MINUTE_MS);
    const before = await savedRoomRow(newer.id);

    await deleteExpiredSavedGames(env, Date.now());

    expect(await leftOf(expired.id)).toEqual(NOTHING_LEFT);
    expect(await savedRoomRow(newer.id)).toEqual(before);
    expect(await unfinishedIn(newer.id)).toBe(2);
    expect(await tablesIn(newer.id)).toContain("saved_match");
    expect(
      (await sendAs(expired.tokens[0] ?? "", "continue_game", { code: expired.code })).reply,
    ).toEqual(rejectedReply("room_not_found"));
  });

  it("deletes a saved test match", async () => {
    const game = await testRoomOf("ExpiredTest", 3);
    await closeWhileAway(game.id);
    await moveClosingBack(game.id, SIXTY_DAYS_MS);

    await deleteExpiredSavedGames(env, Date.now());

    expect(await leftOf(game.id)).toEqual(NOTHING_LEFT);
  });

  it("leaves one a player waits in until the next run after they have gone", async () => {
    const { id, code, tokens } = await savedGameOf(["WaitsIn1", "WaitsIn2"]);
    const [token = ""] = tokens;
    await moveClosingBack(id, SIXTY_DAYS_MS);
    await sendAs(token, "continue_game", { code });

    await deleteExpiredSavedGames(env, Date.now());
    await env.ROOMS.getByName(id).deleteIfExpired();
    expect(await savedRoomRow(id)).toMatchObject({ state: "waiting", players: 1 });

    await sendAs(token, "leave_room", { code });
    expect(await savedRoomRow(id)).toMatchObject({ state: "saved" });

    await deleteExpiredSavedGames(env, Date.now());
    expect(await leftOf(id)).toEqual(NOTHING_LEFT);
  });

  it("is refused by the room when its own clock says it is too early", async () => {
    const { id } = await savedGameOf(["TooEarly1", "TooEarly2"]);

    await deleteExpiredSavedGames(env, Date.now() + SIXTY_DAYS_MS);

    expect(await savedRoomRow(id)).toMatchObject({ state: "saved" });
    expect(await unfinishedIn(id)).toBe(2);
    expect(await alarmOf(id)).toBeNull();
  });

  it("keeps the record of an earlier match in the room for its 30 days", async () => {
    const { id } = await savedGameOf(["Earlier1", "Earlier2"]);
    const endedAt = await runInDurableObject(env.ROOMS.getByName(id), (instance, { storage }) =>
      keepReplay(storage.sql, "EARLYR", Date.now()),
    );
    await moveClosingBack(id, SIXTY_DAYS_MS);

    await deleteExpiredSavedGames(env, Date.now());

    expect(await savedRoomRow(id)).toBeNull();
    expect(await tablesIn(id)).toEqual(["match_replays"]);
    expect(await alarmOf(id)).toBe(endedAt + THIRTY_DAYS_MS);
  });

  it("goes on with the others when one room cannot be reached", async () => {
    const first = await savedGameOf(["Unreached1", "Unreached2"]);
    const second = await savedGameOf(["Reached1", "Reached2"]);
    await moveClosingBack(first.id, SIXTY_DAYS_MS + MINUTE_MS);
    await moveClosingBack(second.id, SIXTY_DAYS_MS);
    const linesLogged = watchConsole();
    const failing = vi.spyOn(env.ROOMS, "getByName").mockImplementationOnce(() => {
      throw new Error("away");
    });

    await deleteExpiredSavedGames(env, Date.now());

    failing.mockRestore();
    expect(linesLogged()).toHaveLength(1);
    expect(await savedRoomRow(first.id)).toMatchObject({ state: "saved" });
    expect(await leftOf(second.id)).toEqual(NOTHING_LEFT);

    await deleteExpiredSavedGames(env, Date.now());
    expect(await leftOf(first.id)).toEqual(NOTHING_LEFT);
  });

  it("stays a saved game for the next run when the database was away", async () => {
    const { id } = await savedGameOf(["NoData1", "NoData2"]);
    await moveClosingBack(id, SIXTY_DAYS_MS);
    const linesLogged = watchConsole();
    const failing = vi.spyOn(env.DB, "batch").mockRejectedValue(new Error("away"));

    await deleteExpiredSavedGames(env, Date.now());

    failing.mockRestore();
    expect(linesLogged().length).toBeGreaterThan(0);
    await runDurableObjectAlarm(env.ROOMS.getByName(id));
    expect(await savedRoomRow(id)).toMatchObject({ state: "saved" });
    expect(await tablesIn(id)).toContain("saved_match");
    expect(await alarmOf(id)).toBeNull();

    await deleteExpiredSavedGames(env, Date.now());
    expect(await leftOf(id)).toEqual(NOTHING_LEFT);
  });

  it("reads no saved game that has not expired", async () => {
    await savedGameOf(["NotRead1", "NotRead2"]);
    await savedGameOf(["NotRead3", "NotRead4"]);

    const { read, written } = await databaseRowsUsedBy(async () =>
      deleteExpiredSavedGames(env, Date.now()),
    );

    expect(read).toBeLessThanOrEqual(1);
    expect(written).toBe(0);
  });
});
