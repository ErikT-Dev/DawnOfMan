import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import { actionsPerDayOf } from "./actionsPerDayOf";
import { countActionsTodayOf } from "./countActionsTodayOf";
import { countStartsTodayOf } from "./countStartsTodayOf";
import { leaveUnlessPlaying } from "./leaveUnlessPlaying";
import { MATCH_STARTS_PER_DAY } from "./MATCH_STARTS_PER_DAY";
import type { RemovedPlayer } from "./RemovedPlayer";

const FIND_PLAYERS_AT_LIMIT = `WITH counted AS (
  SELECT accounts.id AS account, rooms.closed_at IS NULL AS is_new_match,
  (${countActionsTodayOf("accounts.id")}) >= ?3 AS has_no_actions,
  (${countStartsTodayOf("accounts.id")}) >= ${String(MATCH_STARTS_PER_DAY)} AS has_no_starts
  FROM accounts JOIN rooms ON rooms.id = accounts.room_id
  WHERE rooms.id = ?1 AND rooms.state = 'waiting' AND rooms.is_test = 0
)
SELECT account, CASE WHEN has_no_actions THEN 'daily_limit_reached' ELSE 'match_start_limit' END AS reason
FROM counted WHERE has_no_actions OR (is_new_match AND has_no_starts)`;

const PLAYERS_AT_LIMIT_SCHEMA = v.array(
  v.object({
    account: ACCOUNT_ID_SCHEMA,
    reason: v.picklist(["daily_limit_reached", "match_start_limit"]),
  }),
);

const REMOVED_PLAYERS = `SELECT id FROM accounts WHERE room_id = ?1 ->> 'room'
AND id IN (SELECT value FROM json_each(?1, '$.accounts'))`;

const ROOM_THEY_LEAVE = "SELECT ?1 ->> 'room'";

export async function removePlayersAtLimit(
  env: Env,
  room: string,
  now: number,
): Promise<ReadonlyArray<RemovedPlayer>> {
  const db = env.DB;
  const limit = actionsPerDayOf(env);
  const { results } = await db.prepare(FIND_PLAYERS_AT_LIMIT).bind(room, now, limit).all();
  const removed = v.parse(PLAYERS_AT_LIMIT_SCHEMA, results);
  if (removed.length > 0) {
    const accounts = removed.map(({ account }) => account);
    const value = JSON.stringify({ room, accounts });
    await db.batch([...leaveUnlessPlaying(db, { query: REMOVED_PLAYERS, value }, ROOM_THEY_LEAVE)]);
  }
  return removed;
}
