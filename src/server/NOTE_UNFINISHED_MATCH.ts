export const NOTE_UNFINISHED_MATCH = `INSERT OR IGNORE INTO unfinished_matches (account_id, room_id)
SELECT place.value ->> 'account', rooms.id FROM rooms, json_each(rooms.players) AS place
WHERE rooms.id = ?1 AND rooms.state = 'running' AND rooms.accepted <> '[]' AND rooms.is_test = 0`;
