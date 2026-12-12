const FREE_PLAYERS = `UPDATE accounts SET room_id = NULL
WHERE room_id = ?1
AND id IN (SELECT place.value ->> 'account' FROM rooms, json_each(rooms.players) AS place
WHERE rooms.id = ?1)`;

const DELETE_ROOM = "DELETE FROM rooms WHERE id = ?1";

export async function freeClosedRoom(db: D1Database, roomId: string): Promise<void> {
  await db.batch([db.prepare(FREE_PLAYERS).bind(roomId), db.prepare(DELETE_ROOM).bind(roomId)]);
}
