import { DAY_MS } from "./DAY_MS";
import { emailKeyOf } from "./emailKeyOf";
import type { EmailReservation } from "./EmailReservation";
import { sendLink } from "./sendLink";
import { sendReservedEmail } from "./sendReservedEmail";

const FIND_OTHER_OWNER = `SELECT 1 FROM accounts
WHERE email_key = ?1 AND email_confirmed = 1 AND id <> ?2`;

const NOTE_WAITING_ADDRESS = `UPDATE accounts SET pending_email = NULLIF(?2, email),
pending_email_key = CASE WHEN email = ?2 THEN NULL ELSE ?3 END WHERE id = ?1`;

const END_LINK = "DELETE FROM email_links WHERE account_id = ?1 AND kind = 'confirm'";

async function sendInUse(
  env: Env,
  reservation: EmailReservation,
  siteAddress: string,
): Promise<D1PreparedStatement | null> {
  return (await sendReservedEmail(env, reservation, { kind: "in_use", link: siteAddress }))
    ? env.DB.prepare(END_LINK).bind(reservation.accountId)
    : null;
}

export async function sendConfirmation(
  env: Env,
  reservation: EmailReservation,
  siteAddress: string,
): Promise<boolean> {
  const { accountId, email } = reservation;
  const emailKey = emailKeyOf(email);
  const otherOwner = await env.DB.prepare(FIND_OTHER_OWNER).bind(emailKey, accountId).first();
  const changeLink = await (otherOwner === null
    ? sendLink(env, reservation, { kind: "confirm", lastsMs: DAY_MS, siteAddress })
    : sendInUse(env, reservation, siteAddress));
  if (changeLink === null) {
    return false;
  }
  await env.DB.batch([
    env.DB.prepare(NOTE_WAITING_ADDRESS).bind(accountId, email, emailKey),
    changeLink,
  ]);
  return true;
}
