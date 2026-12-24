import { env } from "cloudflare:workers";
import { describe, expect, it } from "vitest";
import { freeClosedRoom } from "./freeClosedRoom";
import { databaseRowsUsedBy } from "./testing/databaseRowsUsedBy";
import { makeGuestToken } from "./testing/makeGuestToken";
import { migrationQuery } from "./testing/migrationQuery";
import { rejectedReply } from "./testing/rejectedReply";
import { roomOfReply } from "./testing/roomOfReply";
import { sendAs } from "./testing/sendAs";
import { startedMatch } from "./testing/startedMatch";
import { waitingRoom } from "./testing/waitingRoom";

const MIGRATION = "0009_rooms_and_matches.sql";
const ROWS_WRITTEN_PER_MATCH_START = 10;

const SAVE_GAME = `INSERT INTO rooms (id, code, size, public, state, players, accepted, created_at)
VALUES (?1, ?1, 2, 0, 'saved', '[]', '[]', 0)`;

const NOTE_SAVED_GAME = `INSERT INTO unfinished_matches (account_id, room_id)
SELECT id, ?1 FROM accounts WHERE username = ?2`;

async function saveGames(username: string, count: number): Promise<void> {
  for (const number of Array(count).keys()) {
    const room = `${username}-${String(number)}`;
    await env.DB.batch([
      env.DB.prepare(SAVE_GAME).bind(room),
      env.DB.prepare(NOTE_SAVED_GAME).bind(room, username),
    ]);
  }
}

async function unfinishedIn(code: string): Promise<ReadonlyArray<unknown>> {
  const { results } = await env.DB.prepare(
    `SELECT accounts.username FROM unfinished_matches
JOIN accounts ON accounts.id = unfinished_matches.account_id
JOIN rooms ON rooms.id = unfinished_matches.room_id
WHERE rooms.code = ? ORDER BY accounts.username`,
  )
    .bind(code)
    .all();
  return results.map((row) => row["username"]);
}

async function idOf(code: string): Promise<string> {
  return String(await env.DB.prepare("SELECT id FROM rooms WHERE code = ?").bind(code).first("id"));
}

describe("the unfinished matches of a player", () => {
  it("are noted when a match starts and forgotten when its room closes", async () => {
    const [code] = await startedMatch("Noted1", "Noted2");
    const room = await idOf(code);
    expect(await unfinishedIn(code)).toEqual(["Noted1", "Noted2"]);

    await freeClosedRoom(env, room);

    const { results } = await env.DB.prepare("SELECT * FROM unfinished_matches WHERE room_id = ?")
      .bind(room)
      .all();
    expect(results).toEqual([]);
  });

  it("keep a player with 3 of them out of new rooms, before anything else is told", async () => {
    const token = await makeGuestToken("Full3");
    await sendAs(token, "create_room", { isPublic: false, size: 2 });
    await saveGames("Full3", 3);

    const created = await sendAs(token, "create_room", { isPublic: false, size: 2 });
    const joined = await sendAs(token, "join_room", { code: "ZZZZZZ" });

    expect(created.reply).toEqual(rejectedReply("too_many_unfinished_matches"));
    expect(joined.reply).toEqual(rejectedReply("too_many_unfinished_matches"));
  });

  it("do not count once their room is gone", async () => {
    const token = await makeGuestToken("Gone3");
    await saveGames("Gone3", 3);
    await env.DB.prepare("DELETE FROM rooms WHERE id = 'Gone3-0'").run();

    const { reply } = await sendAs(token, "create_room", { isPublic: false, size: 2 });

    expect(roomOfReply(reply).players).toEqual(["Gone3"]);
  });
});

describe("the rows a match start writes", () => {
  it("stay within the budget for a public room of 4, the last yes included", async () => {
    const names = ["Rows1", "Rows2", "Rows3", "Rows4"];
    const tokens = await waitingRoom(4, names);
    await env.DB.prepare(
      "UPDATE rooms SET public = 1 WHERE id = (SELECT room_id FROM accounts WHERE username = 'Rows1')",
    ).run();
    const last = tokens.at(-1) ?? "";
    for (const token of tokens.slice(0, -1)) {
      await sendAs(token, "answer_start", { answer: "yes" });
    }

    const { written } = await databaseRowsUsedBy(async () =>
      sendAs(last, "answer_start", { answer: "yes" }),
    );

    const { state, code } = roomOfReply((await sendAs(last, "open_site")).reply);
    expect(state).toBe("running");
    expect(await unfinishedIn(code)).toEqual(names);
    expect(written).toBeGreaterThanOrEqual(names.length);
    expect(written).toBeLessThanOrEqual(ROWS_WRITTEN_PER_MATCH_START);
  });
});

describe("the migration to rooms and matches", () => {
  it("frees the players of waiting rooms, closes those and notes the running matches", async () => {
    const [code, playing] = await startedMatch("Moving1", "Moving2");
    const [waiting = ""] = await waitingRoom(3, ["Parked1"]);
    const { code: closedCode } = roomOfReply((await sendAs(waiting, "open_site")).reply);
    await env.DB.prepare("DELETE FROM unfinished_matches").run();

    for (const start of ["UPDATE accounts", "DELETE FROM rooms", "INSERT INTO unfinished"]) {
      await env.DB.prepare(migrationQuery(MIGRATION, start)).run();
    }

    expect((await sendAs(waiting, "open_site")).reply).toMatchObject({ view: { room: null } });
    expect((await sendAs(waiting, "join_room", { code: closedCode })).reply).toEqual(
      rejectedReply("room_not_found"),
    );
    expect(roomOfReply((await sendAs(playing, "open_site")).reply)).toMatchObject({
      code,
      state: "running",
    });
    expect(await unfinishedIn(code)).toEqual(["Moving1", "Moving2"]);
  });
});
