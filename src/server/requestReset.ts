import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { RequestResetIntent } from "../shared/RequestResetIntent";
import type { SiteReply } from "../shared/SiteReply";
import { isSiteEmailCapReached } from "./isSiteEmailCapReached";
import { isValidEmail } from "./isValidEmail";
import { passesHumanCheck } from "./passesHumanCheck";
import { rejectedMessage } from "./rejectedMessage";
import { sendResetLink } from "./sendResetLink";
import type { SiteCall } from "./SiteCall";

export async function requestReset(
  env: Env,
  { email, humanCheck }: RequestResetIntent,
  { siteAddress, background }: SiteCall,
): Promise<SiteReply> {
  if (!isValidEmail(email)) {
    return rejectedMessage(null, "email_invalid");
  }
  if (!(await passesHumanCheck(env, humanCheck))) {
    return rejectedMessage(null, "human_check_failed");
  }
  if (await isSiteEmailCapReached(env.DB)) {
    return rejectedMessage(null, "site_daily_cap");
  }
  background.waitUntil(sendResetLink(env, email, siteAddress));
  return { type: "reset_requested", protocolVersion: PROTOCOL_VERSION };
}
