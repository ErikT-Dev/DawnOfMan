import { parseSiteIntent } from "../shared/parseSiteIntent";
import type { SiteIntent } from "../shared/SiteIntent";
import type { SiteReply } from "../shared/SiteReply";
import { answerStart } from "./answerStart";
import { confirmEmail } from "./confirmEmail";
import { createRoom } from "./createRoom";
import { findLogin } from "./findLogin";
import { joinRoom } from "./joinRoom";
import { logIn } from "./logIn";
import { logOut } from "./logOut";
import { makeGuest } from "./makeGuest";
import { passesHumanCheck } from "./passesHumanCheck";
import { rejectedMessage } from "./rejectedMessage";
import { resendConfirmation } from "./resendConfirmation";
import { signUp } from "./signUp";
import { siteViewMessage } from "./siteViewMessage";
import { siteViewOf } from "./siteViewOf";
import { visitorViewMessage } from "./visitorViewMessage";

type AccountIntent = Exclude<
  SiteIntent,
  { readonly type: "make_guest" | "sign_up" | "confirm_email" | "log_in" }
>;

async function handleAccountIntent(
  env: Env,
  intent: AccountIntent,
  siteAddress: string,
): Promise<SiteReply> {
  const login = await findLogin(env.DB, intent.token ?? null, Date.now());
  if (!login.ok) {
    return rejectedMessage(null, login.error);
  }
  const { account } = login.value;
  switch (intent.type) {
    case "open_site":
      return siteViewMessage(await siteViewOf(env.DB, account));
    case "create_room":
      return (await passesHumanCheck(env, intent.humanCheck))
        ? createRoom(env.DB, account, intent)
        : rejectedMessage(null, "human_check_failed");
    case "join_room":
      return joinRoom(env.DB, account, intent.code);
    case "answer_start":
      return answerStart(env, account, intent);
    case "resend_confirmation":
      return resendConfirmation(env, account, siteAddress);
    case "log_out":
      return logOut(env, login.value);
  }
}

export async function handleSiteIntent(
  env: Env,
  raw: string,
  siteAddress: string,
): Promise<SiteReply> {
  const parsed = parseSiteIntent(raw);
  if (!parsed.ok) {
    return rejectedMessage(null, parsed.error);
  }
  const intent = parsed.value;
  if (intent.type === "open_site" && intent.token === undefined) {
    return visitorViewMessage(env.DB);
  }
  switch (intent.type) {
    case "make_guest":
      return makeGuest(env, intent);
    case "sign_up":
      return signUp(env, intent, siteAddress);
    case "confirm_email":
      return confirmEmail(env, intent);
    case "log_in":
      return logIn(env, intent);
    case "open_site":
    case "create_room":
    case "join_room":
    case "answer_start":
    case "resend_confirmation":
    case "log_out":
      return handleAccountIntent(env, intent, siteAddress);
  }
}
