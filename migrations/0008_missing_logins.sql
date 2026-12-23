ALTER TABLE accounts ADD COLUMN login_recorded INTEGER NOT NULL DEFAULT 0;

UPDATE accounts SET login_recorded = 1
WHERE registered = 1 OR last_used_at IS NOT NULL OR id IN (SELECT account_id FROM logins);

CREATE INDEX accounts_without_recorded_login ON accounts (login_recorded)
WHERE login_recorded = 0;
