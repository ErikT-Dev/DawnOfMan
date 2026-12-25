import type { AccountSet } from "./AccountSet";
import { BOT_ACCOUNT_PREFIX } from "./BOT_ACCOUNT_PREFIX";

export function leaveUnlessPlaying(
  db: D1Database,
  { query: accounts, value }: AccountSet,
  sharedRoom: string | null = null,
): ReadonlyArray<D1PreparedStatement> {
  const rooms = sharedRoom ?? `SELECT room_id FROM accounts WHERE id IN (${accounts})`;
  const isFreePlace = `place.value ->> 'account' IN (${accounts})
AND (rooms.state <> 'running' OR NOT EXISTS (SELECT 1 FROM unfinished_matches AS playing
WHERE playing.account_id = place.value ->> 'account' AND playing.room_id = rooms.id))`;
  const freePlaces = `UPDATE rooms SET asked_at = NULL, held_back = 0,
accepted = CASE state WHEN 'running' THEN accepted ELSE '[]' END, players = (
  SELECT json_group_array(json(place.value) ORDER BY place.key)
  FROM json_each(rooms.players) AS place WHERE NOT (${isFreePlace})
)
WHERE id IN (${rooms}) AND state IN ('waiting', 'running', 'ended')
AND EXISTS (SELECT 1 FROM json_each(rooms.players) AS place WHERE ${isFreePlace})`;
  const isEmpty = `NOT EXISTS (SELECT 1 FROM json_each(rooms.players) AS place
WHERE place.value ->> 'account' NOT LIKE '${BOT_ACCOUNT_PREFIX}%')`;
  const closeEmptyRooms = [
    `UPDATE rooms SET state = 'saved', players = '[]'
WHERE id IN (${rooms}) AND state = 'waiting' AND closed_at IS NOT NULL AND ${isEmpty}`,
    `DELETE FROM rooms WHERE id IN (${rooms}) AND state IN ('waiting', 'ended') AND ${isEmpty}`,
  ];
  const freePlayers = `UPDATE accounts SET room_id = NULL
WHERE id IN (${accounts}) AND room_id IS NOT NULL
AND NOT EXISTS (SELECT 1 FROM rooms JOIN unfinished_matches AS playing ON playing.room_id = rooms.id
WHERE rooms.id = accounts.room_id AND rooms.state = 'running' AND playing.account_id = accounts.id)`;
  const changes =
    sharedRoom === null
      ? [freePlaces, ...closeEmptyRooms, freePlayers]
      : [freePlaces, freePlayers, ...closeEmptyRooms];
  return changes.map((change) => db.prepare(change).bind(value));
}
