const IS_WAITING = "rooms.id = ?1 AND rooms.state = 'waiting'";

const FREE_WAITING_PLAYERS = `UPDATE accounts SET room_id = NULL
WHERE room_id = ?1
AND id IN (SELECT place.value ->> 'account' FROM rooms, json_each(rooms.players) AS place
WHERE ${IS_WAITING})`;

const BACK_TO_SAVED_GAME = `UPDATE rooms SET state = 'saved', players = '[]', accepted = '[]',
asked_at = NULL, held_back = 0
WHERE ${IS_WAITING} AND closed_at IS NOT NULL`;

const DELETE_WAITING_ROOM = `DELETE FROM rooms WHERE ${IS_WAITING}`;

export async function closeWaitingRoom(db: D1Database, roomId: string): Promise<void> {
  await db.batch(
    [FREE_WAITING_PLAYERS, BACK_TO_SAVED_GAME, DELETE_WAITING_ROOM].map((change) =>
      db.prepare(change).bind(roomId),
    ),
  );
}
