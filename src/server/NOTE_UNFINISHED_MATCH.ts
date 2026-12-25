export const NOTE_UNFINISHED_MATCH = `INSERT OR IGNORE INTO unfinished_matches (account_id, room_id)
SELECT accounts.id, rooms.id FROM rooms, json_each(rooms.players) AS place
JOIN accounts ON accounts.id = place.value ->> 'account'
WHERE rooms.id = ?1 AND rooms.state = 'running' AND rooms.accepted <> '[]'`;
