export const FORGET_UNFINISHED_MATCH = `DELETE FROM unfinished_matches WHERE room_id = ?1
AND account_id IN (SELECT place.value ->> 'account'
FROM rooms, json_each(coalesce(rooms.match_players, rooms.players)) AS place
WHERE rooms.id = ?1)
RETURNING account_id AS id`;
