export const COUNT_UNFINISHED_MATCHES = `SELECT COUNT(*) FROM unfinished_matches AS unfinished
JOIN rooms AS unfinished_room ON unfinished_room.id = unfinished.room_id
WHERE unfinished.account_id = ?1`;
