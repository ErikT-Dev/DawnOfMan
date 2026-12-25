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
