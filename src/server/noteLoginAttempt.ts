import { FAILED_LOGINS_LAST_MS } from "./FAILED_LOGINS_LAST_MS";

const FAILURES_WITHOUT_CHECK = 3;

const IS_CHECK_NEEDED = `COALESCE((SELECT needs_check FROM failed_logins
WHERE subject = ?1 AND failed_at > ?3 ORDER BY failed_at DESC, needs_check DESC LIMIT 1), 0)`;

const RECENT_FAILURES = `(SELECT COUNT(*) FROM failed_logins
WHERE subject = ?1 AND failed_at > ?3)`;

const NOTE_ATTEMPT = `INSERT INTO failed_logins (subject, failed_at, needs_check)
SELECT ?1, ?2, ${IS_CHECK_NEEDED} = 1 OR ${RECENT_FAILURES} + 1 >= ?4
WHERE ?5 = 1 OR ${IS_CHECK_NEEDED} = 0`;

const FORGET_OLD_FAILURES = "DELETE FROM failed_logins WHERE subject = ?1 AND failed_at <= ?2";

type LoginAttempt = {
  readonly subject: string;
  readonly hasPassedCheck: boolean;
};

export async function noteLoginAttempt(
  db: D1Database,
  { subject, hasPassedCheck }: LoginAttempt,
): Promise<boolean> {
  const now = Date.now();
  const forgottenUntil = now - FAILED_LOGINS_LAST_MS;
  const [noted] = await db.batch([
    db
      .prepare(NOTE_ATTEMPT)
      .bind(subject, now, forgottenUntil, FAILURES_WITHOUT_CHECK, hasPassedCheck ? 1 : 0),
    db.prepare(FORGET_OLD_FAILURES).bind(subject, forgottenUntil),
  ]);
  return (noted?.meta.changes ?? 0) > 0;
}
