export const FREE_PLAYERS_IN_ROOM = `UPDATE accounts SET room_id = NULL
WHERE room_id = ?1
AND id IN (SELECT place.value ->> 'account' FROM rooms, json_each(rooms.players) AS place
WHERE rooms.id = ?1)
RETURNING id`;
