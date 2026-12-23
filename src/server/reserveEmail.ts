import * as v from "valibot";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { AccountId } from "./AccountId";
import { emailKeyOf } from "./emailKeyOf";
import type { EmailReservation } from "./EmailReservation";
import { endOfUtcDay } from "./endOfUtcDay";
import { randomHex } from "./randomHex";
import { sha256Hex } from "./sha256Hex";
import { SITE_EMAILS_PER_DAY } from "./SITE_EMAILS_PER_DAY";

const EMAILS_PER_DAY = 3;
const RESERVATION_ID_BYTES = 16;

const RESERVE = `INSERT INTO sent_emails (id, account_id, address_hash, day_ends_at)
SELECT ?1, ?2, ?3, ?4
WHERE (SELECT COUNT(*) FROM sent_emails WHERE day_ends_at > ?5 AND account_id = ?2) < ?6
AND (SELECT COUNT(*) FROM sent_emails WHERE day_ends_at > ?5 AND address_hash = ?3) < ?6
AND (SELECT COUNT(*) FROM sent_emails WHERE day_ends_at > ?5) < ?7`;

const COUNT_TODAY = "SELECT COUNT(*) AS emails FROM sent_emails WHERE day_ends_at > ?1";

const COUNT_SCHEMA = v.object({ emails: v.number() });

export async function reserveEmail(
  db: D1Database,
  accountId: AccountId,
  email: string,
): Promise<Result<EmailReservation, ReasonCode>> {
  const id = randomHex(RESERVATION_ID_BYTES);
  const addressHash = await sha256Hex(emailKeyOf(email));
  const now = Date.now();
  const [reserved, counted] = await db.batch([
    db
      .prepare(RESERVE)
      .bind(id, accountId, addressHash, endOfUtcDay(now), now, EMAILS_PER_DAY, SITE_EMAILS_PER_DAY),
    db.prepare(COUNT_TODAY).bind(now),
  ]);
  if ((reserved?.meta.changes ?? 0) > 0) {
    return { ok: true, value: { id, accountId, email } };
  }
  const { emails } = v.parse(COUNT_SCHEMA, counted?.results[0]);
  return {
    ok: false,
    error: emails >= SITE_EMAILS_PER_DAY ? "site_daily_cap" : "email_limit_reached",
  };
}
