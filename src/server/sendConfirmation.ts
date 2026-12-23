import { DAY_MS } from "./DAY_MS";
import { emailKeyOf } from "./emailKeyOf";
import type { EmailReservation } from "./EmailReservation";
import type { EmailToSend } from "./EmailToSend";
import { randomHex } from "./randomHex";
import { releaseEmail } from "./releaseEmail";
import { sendEmail } from "./sendEmail";
import { sha256Hex } from "./sha256Hex";

const LINK_TOKEN_BYTES = 32;

const FIND_OTHER_OWNER = `SELECT 1 FROM accounts
WHERE email_key = ?1 AND email_confirmed = 1 AND id <> ?2`;

const KEEP_LINK = `INSERT INTO email_links (account_id, kind, token_hash, email, email_key, expires_at)
SELECT id, 'confirm', ?2, ?3, ?4, ?5 FROM accounts WHERE id = ?1
ON CONFLICT (account_id, kind) DO UPDATE SET token_hash = excluded.token_hash,
email = excluded.email, email_key = excluded.email_key, expires_at = excluded.expires_at`;

async function sendOrRelease(
  env: Env,
  reservation: EmailReservation,
  email: EmailToSend,
): Promise<boolean> {
  const isSent = await sendEmail(env, email);
  if (!isSent) {
    await releaseEmail(env.DB, reservation);
  }
  return isSent;
}

export async function sendConfirmation(
  env: Env,
  reservation: EmailReservation,
  siteAddress: string,
): Promise<boolean> {
  const { accountId, email } = reservation;
  const emailKey = emailKeyOf(email);
  const otherOwner = await env.DB.prepare(FIND_OTHER_OWNER).bind(emailKey, accountId).first();
  if (otherOwner !== null) {
    return sendOrRelease(env, reservation, { to: email, kind: "in_use", link: siteAddress });
  }
  const token = randomHex(LINK_TOKEN_BYTES);
  const link = `${siteAddress}/#confirm=${token}`;
  const isSent = await sendOrRelease(env, reservation, { to: email, kind: "confirm", link });
  if (isSent) {
    await env.DB.prepare(KEEP_LINK)
      .bind(accountId, await sha256Hex(token), email, emailKey, Date.now() + DAY_MS)
      .run();
  }
  return isSent;
}
