ALTER TABLE accounts ADD COLUMN pending_email TEXT;

ALTER TABLE accounts ADD COLUMN pending_email_key TEXT;

CREATE INDEX accounts_by_pending_email ON accounts (pending_email_key)
WHERE pending_email_key IS NOT NULL;
