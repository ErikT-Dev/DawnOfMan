import * as v from "valibot";
import type { SiteReply } from "../shared/SiteReply";
import { rejectedMessage } from "./rejectedMessage";
import { reserveEmail } from "./reserveEmail";
import { sendConfirmation } from "./sendConfirmation";
import { siteViewMessage } from "./siteViewMessage";
import { siteViewOf } from "./siteViewOf";
import type { StoredAccount } from "./StoredAccount";

const FIND_UNCONFIRMED = `SELECT COALESCE(pending_email, email) AS email FROM accounts
WHERE id = ?1 AND (pending_email IS NOT NULL OR (email_confirmed = 0 AND email IS NOT NULL))`;

const EMAIL_SCHEMA = v.nullable(v.object({ email: v.string() }));

export async function resendConfirmation(
  env: Env,
  account: StoredAccount,
  siteAddress: string,
): Promise<SiteReply> {
  if (!account.isRegistered) {
    return rejectedMessage(null, "not_registered");
  }
  const row = await env.DB.prepare(FIND_UNCONFIRMED).bind(account.id).first();
  const unconfirmed = v.parse(EMAIL_SCHEMA, row);
  if (unconfirmed !== null) {
    const reservation = await reserveEmail(env.DB, account.id, unconfirmed.email);
    if (!reservation.ok) {
      return rejectedMessage(null, reservation.error);
    }
    if (!(await sendConfirmation(env, reservation.value, siteAddress))) {
      return rejectedMessage(null, "email_not_sent");
    }
  }
  return siteViewMessage(await siteViewOf(env.DB, account));
}
