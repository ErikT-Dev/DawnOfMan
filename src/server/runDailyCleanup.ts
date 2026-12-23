import { deleteAccounts } from "./deleteAccounts";
import { FAILED_LOGINS_LAST_MS } from "./FAILED_LOGINS_LAST_MS";
import { LOGIN_LASTS_MS } from "./LOGIN_LASTS_MS";

const UNUSED_GUESTS = `SELECT accounts.id FROM logins JOIN accounts ON accounts.id = logins.account_id
WHERE logins.last_used_at <= ?1 AND accounts.registered = 0
UNION ALL SELECT id FROM accounts
WHERE registered = 0 AND last_used_at IS NOT NULL AND last_used_at <= ?1`;

export async function runDailyCleanup(db: D1Database, now: number): Promise<void> {
  const unusedSince = now - LOGIN_LASTS_MS;
  await db.batch([
    ...deleteAccounts(db, { query: UNUSED_GUESTS, value: unusedSince }),
    db.prepare("DELETE FROM logins WHERE last_used_at <= ?1").bind(unusedSince),
    db.prepare("DELETE FROM failed_logins WHERE failed_at <= ?1").bind(now - FAILED_LOGINS_LAST_MS),
    db.prepare("DELETE FROM email_links WHERE expires_at <= ?1").bind(now),
    db.prepare("DELETE FROM sent_emails WHERE day_ends_at <= ?1").bind(now),
  ]);
}
