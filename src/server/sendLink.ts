import { emailKeyOf } from "./emailKeyOf";
import type { EmailReservation } from "./EmailReservation";
import type { LinkToSend } from "./LinkToSend";
import { randomHex } from "./randomHex";
import { sendReservedEmail } from "./sendReservedEmail";
import { sha256Hex } from "./sha256Hex";

const LINK_TOKEN_BYTES = 32;

const KEEP_LINK = `INSERT INTO email_links (account_id, kind, token_hash, email, email_key, expires_at)
SELECT id, ?2, ?3, ?4, ?5, ?6 FROM accounts WHERE id = ?1
ON CONFLICT (account_id, kind) DO UPDATE SET token_hash = excluded.token_hash,
email = excluded.email, email_key = excluded.email_key, expires_at = excluded.expires_at`;

export async function sendLink(
  env: Env,
  reservation: EmailReservation,
  { kind, lastsMs, siteAddress }: LinkToSend,
): Promise<D1PreparedStatement | null> {
  const { accountId, email } = reservation;
  const token = randomHex(LINK_TOKEN_BYTES);
  const link = `${siteAddress}/#${kind}=${token}`;
  if (!(await sendReservedEmail(env, reservation, { kind, link }))) {
    return null;
  }
  return env.DB.prepare(KEEP_LINK).bind(
    accountId,
    kind,
    await sha256Hex(token),
    email,
    emailKeyOf(email),
    Date.now() + lastsMs,
  );
}
