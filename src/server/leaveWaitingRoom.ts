import type { AccountId } from "./AccountId";

const FREE_PLACE = `UPDATE rooms SET accepted = '[]', players = json_remove(players, (
  SELECT place.fullkey FROM json_each(rooms.players) AS place WHERE place.value ->> 'account' = ?1
))
WHERE id = (SELECT room_id FROM accounts WHERE id = ?1) AND state = 'waiting'
AND EXISTS (SELECT 1 FROM json_each(rooms.players) AS place WHERE place.value ->> 'account' = ?1)`;

const CLOSE_EMPTY_ROOM = `DELETE FROM rooms
WHERE id = (SELECT room_id FROM accounts WHERE id = ?1) AND state = 'waiting' AND players = '[]'`;

const FREE_PLAYER = `UPDATE accounts SET room_id = NULL
WHERE id = ?1 AND room_id IS NOT NULL
AND NOT EXISTS (SELECT 1 FROM rooms WHERE rooms.id = accounts.room_id AND state = 'running')`;

export function leaveWaitingRoom(
  db: D1Database,
  account: AccountId,
): ReadonlyArray<D1PreparedStatement> {
  return [FREE_PLACE, CLOSE_EMPTY_ROOM, FREE_PLAYER].map((query) =>
    db.prepare(query).bind(account),
  );
}
