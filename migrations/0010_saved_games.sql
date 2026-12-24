ALTER TABLE rooms ADD COLUMN closed_at INTEGER;

ALTER TABLE rooms ADD COLUMN round INTEGER;

ALTER TABLE unfinished_matches ADD COLUMN victory_points INTEGER;

CREATE INDEX saved_rooms ON rooms (closed_at)
WHERE state = 'saved';

INSERT OR IGNORE INTO unfinished_matches (account_id, room_id)
SELECT accounts.id, rooms.id FROM accounts JOIN rooms ON rooms.id = accounts.room_id
WHERE rooms.state = 'running' AND rooms.is_test = 1;
