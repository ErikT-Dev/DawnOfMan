CREATE TABLE sent_emails (
  id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL,
  address_hash TEXT NOT NULL,
  day_ends_at INTEGER NOT NULL
) WITHOUT ROWID;

CREATE INDEX sent_emails_by_day ON sent_emails (day_ends_at);

CREATE TABLE email_links (
  account_id TEXT NOT NULL REFERENCES accounts (id) ON DELETE CASCADE,
  kind TEXT NOT NULL,
  token_hash TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL,
  email_key TEXT NOT NULL,
  expires_at INTEGER NOT NULL,
  PRIMARY KEY (account_id, kind)
) WITHOUT ROWID;

CREATE INDEX email_links_by_address ON email_links (email_key);

CREATE INDEX email_links_by_expiry ON email_links (expires_at);
