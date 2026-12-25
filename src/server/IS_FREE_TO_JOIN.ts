export const IS_FREE_TO_JOIN = `NOT EXISTS (SELECT 1 FROM accounts AS joiner
JOIN rooms AS current_room ON current_room.id = joiner.room_id
WHERE joiner.id = ?1 AND current_room.state <> 'ended'
AND (current_room.state <> 'running' OR EXISTS (SELECT 1 FROM unfinished_matches AS playing
WHERE playing.account_id = joiner.id AND playing.room_id = current_room.id)))`;
