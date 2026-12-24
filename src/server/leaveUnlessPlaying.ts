import type { AccountSet } from "./AccountSet";
import { BOT_ACCOUNT_PREFIX } from "./BOT_ACCOUNT_PREFIX";

export function leaveUnlessPlaying(
  db: D1Database,
  { query: accounts, value }: AccountSet,
): ReadonlyArray<D1PreparedStatement> {
  const rooms = `SELECT room_id FROM accounts WHERE id IN (${accounts})`;
  const freePlaces = `UPDATE rooms SET accepted = '[]', asked_at = NULL, players = (
  SELECT json_group_array(json(place.value) ORDER BY place.key)
  FROM json_each(rooms.players) AS place WHERE place.value ->> 'account' NOT IN (${accounts})
)
WHERE id IN (${rooms}) AND state IN ('waiting', 'ended')
AND EXISTS (SELECT 1 FROM json_each(rooms.players) AS place
WHERE place.value ->> 'account' IN (${accounts}))`;
  const closeEmptyRooms = `DELETE FROM rooms
WHERE id IN (${rooms}) AND state IN ('waiting', 'ended') 
AND NOT EXISTS (SELECT 1 FROM json_each(rooms.players) AS place
WHERE place.value ->> 'account' NOT LIKE '${BOT_ACCOUNT_PREFIX}%')`;
  const freePlayers = `UPDATE accounts SET room_id = NULL
WHERE id IN (${accounts}) AND room_id IS NOT NULL
AND NOT EXISTS (SELECT 1 FROM rooms WHERE rooms.id = accounts.room_id AND state = 'running')`;
  return [freePlaces, closeEmptyRooms, freePlayers].map((change) => db.prepare(change).bind(value));
}
