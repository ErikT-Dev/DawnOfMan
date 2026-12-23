ALTER TABLE accounts ADD COLUMN email TEXT;

ALTER TABLE accounts ADD COLUMN email_key TEXT;

ALTER TABLE accounts ADD COLUMN email_confirmed INTEGER NOT NULL DEFAULT 0;

ALTER TABLE accounts ADD COLUMN email_entered_at INTEGER;

ALTER TABLE accounts ADD COLUMN password_hash TEXT;

CREATE INDEX accounts_by_email ON accounts (email_key, email_confirmed DESC, email_entered_at)
WHERE email_key IS NOT NULL;

CREATE UNIQUE INDEX accounts_by_confirmed_email ON accounts (email_key)
WHERE email_confirmed = 1;

CREATE TABLE failed_logins (
  subject TEXT NOT NULL,
  failed_at INTEGER NOT NULL,
  id INTEGER NOT NULL DEFAULT (random()),
  needs_check INTEGER NOT NULL,
  PRIMARY KEY (subject, failed_at, id)
) WITHOUT ROWID;

CREATE INDEX failed_logins_by_time ON failed_logins (failed_at);
