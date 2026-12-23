const RECORD_LOGINS = `INSERT OR IGNORE INTO logins (token_hash, account_id, last_used_at)
SELECT token_hash, id, (created_at / 86400000 + 1) * 86400000 FROM accounts WHERE login_recorded = 0`;

const NOTE_RECORDED = "UPDATE accounts SET login_recorded = 1 WHERE login_recorded = 0";

export function recordMissingLogins(db: D1Database): ReadonlyArray<D1PreparedStatement> {
  return [db.prepare(RECORD_LOGINS), db.prepare(NOTE_RECORDED)];
}
