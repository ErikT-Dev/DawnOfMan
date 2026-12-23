CREATE TABLE logins (
  token_hash TEXT PRIMARY KEY,
  account_id TEXT NOT NULL REFERENCES accounts (id) ON DELETE CASCADE,
  last_used_at INTEGER NOT NULL
) WITHOUT ROWID;

CREATE INDEX logins_by_account ON logins (account_id);

CREATE INDEX logins_by_last_use ON logins (last_used_at);

INSERT INTO logins (token_hash, account_id, last_used_at)
SELECT token_hash, id, (unixepoch() / 86400 + 1) * 86400000 FROM accounts;

ALTER TABLE accounts ADD COLUMN last_used_at INTEGER;

CREATE INDEX logged_out_guests_by_last_use ON accounts (last_used_at)
WHERE registered = 0 AND last_used_at IS NOT NULL;
