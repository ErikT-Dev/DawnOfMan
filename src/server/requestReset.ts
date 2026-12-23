import * as v from "valibot";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { RequestResetIntent } from "../shared/RequestResetIntent";
import type { SiteReply } from "../shared/SiteReply";
import { ACCOUNT_ID_SCHEMA } from "./ACCOUNT_ID_SCHEMA";
import { emailKeyOf } from "./emailKeyOf";
import { isValidEmail } from "./isValidEmail";
import { passesHumanCheck } from "./passesHumanCheck";
import { rejectedMessage } from "./rejectedMessage";
import { reserveEmail } from "./reserveEmail";
import { sendLink } from "./sendLink";

const RESET_LINK_LASTS_MS = 3_600_000;

const FIND_OWNER = "SELECT id, email FROM accounts WHERE email_key = ?1 AND email_confirmed = 1";

const OWNER_SCHEMA = v.nullable(v.object({ id: ACCOUNT_ID_SCHEMA, email: v.string() }));

export async function requestReset(
  env: Env,
  { email, humanCheck }: RequestResetIntent,
  siteAddress: string,
): Promise<SiteReply> {
  if (!isValidEmail(email)) {
    return rejectedMessage(null, "email_invalid");
  }
  if (!(await passesHumanCheck(env, humanCheck))) {
    return rejectedMessage(null, "human_check_failed");
  }
  const row = await env.DB.prepare(FIND_OWNER).bind(emailKeyOf(email)).first();
  const owner = v.parse(OWNER_SCHEMA, row);
  if (owner === null) {
    return rejectedMessage(null, "email_not_confirmed");
  }
  const reservation = await reserveEmail(env.DB, owner.id, owner.email);
  if (!reservation.ok) {
    return rejectedMessage(null, reservation.error);
  }
  const keepLink = await sendLink(env, reservation.value, {
    kind: "reset",
    lastsMs: RESET_LINK_LASTS_MS,
    siteAddress,
  });
  if (keepLink === null) {
    return rejectedMessage(null, "email_not_sent");
  }
  await keepLink.run();
  return { type: "reset_requested", protocolVersion: PROTOCOL_VERSION };
}
