ALTER TABLE rooms ADD COLUMN asked_at INTEGER;

ALTER TABLE rooms ADD COLUMN ended_at INTEGER;

ALTER TABLE rooms ADD COLUMN match_players TEXT;

ALTER TABLE rooms ADD COLUMN is_test INTEGER NOT NULL DEFAULT 0;

UPDATE accounts SET room_id = NULL
WHERE room_id IN (SELECT id FROM rooms WHERE state = 'waiting');

DELETE FROM rooms WHERE state = 'waiting';

CREATE INDEX waiting_rooms ON rooms (public, asked_at, created_at)
WHERE state = 'waiting';

CREATE TABLE rejoin_waits (
  room_id TEXT NOT NULL REFERENCES rooms (id) ON DELETE CASCADE,
  account_id TEXT NOT NULL,
  removed_at INTEGER NOT NULL,
  PRIMARY KEY (room_id, account_id)
) WITHOUT ROWID;

CREATE TABLE unfinished_matches (
  account_id TEXT NOT NULL REFERENCES accounts (id) ON DELETE CASCADE,
  room_id TEXT NOT NULL,
  PRIMARY KEY (account_id, room_id)
) WITHOUT ROWID;

INSERT INTO unfinished_matches (account_id, room_id)
SELECT accounts.id, rooms.id FROM accounts JOIN rooms ON rooms.id = accounts.room_id
WHERE rooms.state = 'running';

CREATE TABLE replays (
  code TEXT NOT NULL,
  ended_at INTEGER NOT NULL,
  room_id TEXT NOT NULL,
  PRIMARY KEY (code, ended_at, room_id)
) WITHOUT ROWID;
