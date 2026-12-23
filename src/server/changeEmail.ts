import type { ChangeEmailIntent } from "../shared/ChangeEmailIntent";
import type { ReasonCode } from "../shared/ReasonCode";
import type { SiteReply } from "../shared/SiteReply";
import { emailKeyOf } from "./emailKeyOf";
import { isValidEmail } from "./isValidEmail";
import { passesHumanCheck } from "./passesHumanCheck";
import { rejectedMessage } from "./rejectedMessage";
import { reserveEmail } from "./reserveEmail";
import { sendConfirmation } from "./sendConfirmation";
import { siteViewMessage } from "./siteViewMessage";
import { siteViewOf } from "./siteViewOf";
import type { StoredAccount } from "./StoredAccount";

const FIND_SAME_CONFIRMED = `SELECT 1 FROM accounts
WHERE id = ?1 AND email_key = ?2 AND email_confirmed = 1`;

async function rejectionOf(
  env: Env,
  account: StoredAccount,
  { email, humanCheck }: ChangeEmailIntent,
): Promise<ReasonCode | null> {
  if (!account.isRegistered) {
    return "not_registered";
  }
  if (!isValidEmail(email)) {
    return "email_invalid";
  }
  return (await passesHumanCheck(env, humanCheck)) ? null : "human_check_failed";
}

async function isConfirmedAlready(
  db: D1Database,
  account: StoredAccount,
  email: string,
): Promise<boolean> {
  const same = db.prepare(FIND_SAME_CONFIRMED).bind(account.id, emailKeyOf(email));
  return (await same.first()) !== null;
}

export async function changeEmail(
  env: Env,
  account: StoredAccount,
  intent: ChangeEmailIntent,
  siteAddress: string,
): Promise<SiteReply> {
  const rejection = await rejectionOf(env, account, intent);
  if (rejection !== null) {
    return rejectedMessage(null, rejection);
  }
  if (!(await isConfirmedAlready(env.DB, account, intent.email))) {
    const reservation = await reserveEmail(env.DB, account.id, intent.email);
    if (!reservation.ok) {
      return rejectedMessage(null, reservation.error);
    }
    if (!(await sendConfirmation(env, reservation.value, siteAddress))) {
      return rejectedMessage(null, "email_not_sent");
    }
  }
  return siteViewMessage(await siteViewOf(env.DB, account));
}
