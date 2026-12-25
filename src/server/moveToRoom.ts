import type { AccountId } from "../shared/AccountId";
import { leaveUnlessPlaying } from "./leaveUnlessPlaying";

const PLAYER_WITH_NEW_PLACE = `SELECT accounts.id FROM accounts
WHERE accounts.id = ?1 ->> 'account' AND accounts.room_id <> ?1 ->> 'room' AND EXISTS (
  SELECT 1 FROM rooms AS new_room, json_each(new_room.players) AS new_place
  WHERE new_room.id = ?1 ->> 'room' AND new_place.value ->> 'account' = accounts.id
)`;

const SEAT_PLAYER = `UPDATE accounts SET room_id = ?2
WHERE id = ?1 AND room_id IS NULL AND EXISTS (
  SELECT 1 FROM rooms, json_each(rooms.players) AS place
  WHERE rooms.id = ?2 AND place.value ->> 'account' = ?1
)`;

export function moveToRoom(
  db: D1Database,
  account: AccountId,
  room: string,
): ReadonlyArray<D1PreparedStatement> {
  return [
    ...leaveUnlessPlaying(db, {
      query: PLAYER_WITH_NEW_PLACE,
      value: JSON.stringify({ account, room }),
    }),
    db.prepare(SEAT_PLAYER).bind(account, room),
  ];
}
