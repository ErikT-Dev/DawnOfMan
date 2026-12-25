CREATE TABLE match_records (
  id TEXT PRIMARY KEY,
  ended_at INTEGER NOT NULL,
  record TEXT NOT NULL
) WITHOUT ROWID;

CREATE TABLE match_histories (
  account_id TEXT NOT NULL,
  ended_at INTEGER NOT NULL,
  record_id TEXT NOT NULL,
  PRIMARY KEY (account_id, ended_at, record_id)
) WITHOUT ROWID;

ALTER TABLE rooms ADD COLUMN record_id TEXT;

CREATE TABLE match_starts (
  day_ends_at INTEGER NOT NULL,
  id TEXT NOT NULL,
  is_continued INTEGER NOT NULL,
  players TEXT NOT NULL,
  PRIMARY KEY (day_ends_at, id)
) WITHOUT ROWID;

ALTER TABLE rooms ADD COLUMN held_back INTEGER NOT NULL DEFAULT 0;

CREATE TABLE day_actions (
  day_ends_at INTEGER NOT NULL,
  room_id TEXT NOT NULL,
  actions TEXT NOT NULL,
  PRIMARY KEY (day_ends_at, room_id)
) WITHOUT ROWID;

CREATE TABLE chat_days (
  day_ends_at INTEGER PRIMARY KEY,
  messages INTEGER NOT NULL
);

CREATE TABLE maintenance (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  on_since INTEGER NOT NULL
);
