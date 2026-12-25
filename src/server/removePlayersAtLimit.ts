import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import { countStartsTodayOf } from "./countStartsTodayOf";
import { leaveUnlessPlaying } from "./leaveUnlessPlaying";
import { MATCH_STARTS_PER_DAY } from "./MATCH_STARTS_PER_DAY";
import type { RemovedPlayer } from "./RemovedPlayer";

const FIND_PLAYERS_AT_LIMIT = `SELECT accounts.id AS account FROM accounts
JOIN rooms ON rooms.id = accounts.room_id
WHERE rooms.id = ?1 AND rooms.state = 'waiting' AND rooms.closed_at IS NULL AND rooms.is_test = 0
AND (${countStartsTodayOf("accounts.id")}) >= ${String(MATCH_STARTS_PER_DAY)}`;

const PLAYERS_AT_LIMIT_SCHEMA = v.array(v.object({ account: ACCOUNT_ID_SCHEMA }));

const REMOVED_PLAYERS = `SELECT id FROM accounts WHERE room_id = ?1 ->> 'room'
AND id IN (SELECT value FROM json_each(?1, '$.accounts'))`;

const ROOM_THEY_LEAVE = "SELECT ?1 ->> 'room'";

export async function removePlayersAtLimit(
  db: D1Database,
  room: string,
  now: number,
): Promise<ReadonlyArray<RemovedPlayer>> {
  const { results } = await db.prepare(FIND_PLAYERS_AT_LIMIT).bind(room, now).all();
  const accounts = v.parse(PLAYERS_AT_LIMIT_SCHEMA, results).map(({ account }) => account);
  if (accounts.length > 0) {
    const value = JSON.stringify({ room, accounts });
    await db.batch([...leaveUnlessPlaying(db, { query: REMOVED_PLAYERS, value }, ROOM_THEY_LEAVE)]);
  }
  return accounts.map((account) => ({ account, reason: "match_start_limit" }));
}
