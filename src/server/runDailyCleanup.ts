import { deleteAccounts } from "./deleteAccounts";
import { FAILED_LOGINS_LAST_MS } from "./FAILED_LOGINS_LAST_MS";
import { leaveEveryMatch } from "./leaveEveryMatch";
import { LOGIN_LASTS_MS } from "./LOGIN_LASTS_MS";
import { PROFILE_CHANGE_LIMITS } from "./PROFILE_CHANGE_LIMITS";
import { recordMissingLogins } from "./recordMissingLogins";

const UNUSED_GUESTS = `SELECT accounts.id FROM logins JOIN accounts ON accounts.id = logins.account_id
WHERE logins.last_used_at <= ?1 AND accounts.registered = 0
UNION ALL SELECT id FROM accounts
WHERE registered = 0 AND last_used_at IS NOT NULL AND last_used_at <= ?1`;

const DELETE_UNUSED_LOGINS = `DELETE FROM logins WHERE last_used_at <= ?1
AND (SELECT registered FROM accounts WHERE accounts.id = logins.account_id) = 1`;

const LONGEST_CHANGE_LIMIT_MS = Math.max(
  ...Object.values(PROFILE_CHANGE_LIMITS).map(({ withinMs }) => withinMs),
);

export async function runDailyCleanup(env: Env, now: number): Promise<void> {
  const unusedSince = now - LOGIN_LASTS_MS;
  const unusedGuests = { query: UNUSED_GUESTS, value: unusedSince };
  await leaveEveryMatch(env, unusedGuests);
  const db = env.DB;
  await db.batch([
    ...recordMissingLogins(db),
    ...deleteAccounts(db, unusedGuests),
    db.prepare(DELETE_UNUSED_LOGINS).bind(unusedSince),
    db.prepare("DELETE FROM failed_logins WHERE failed_at <= ?1").bind(now - FAILED_LOGINS_LAST_MS),
    db.prepare("DELETE FROM email_links WHERE expires_at <= ?1").bind(now),
    db
      .prepare("DELETE FROM profile_changes WHERE changed_at <= ?1")
      .bind(now - LONGEST_CHANGE_LIMIT_MS),
    db.prepare("DELETE FROM sent_emails WHERE day_ends_at <= ?1").bind(now),
    db.prepare("DELETE FROM match_starts WHERE day_ends_at <= ?1").bind(now),
    db.prepare("DELETE FROM chat_days WHERE day_ends_at <= ?1").bind(now),
    db.prepare("DELETE FROM day_actions WHERE day_ends_at <= ?1").bind(now),
  ]);
}
