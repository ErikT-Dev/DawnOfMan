import { parseSiteIntent } from "../shared/parseSiteIntent";
import type { SiteIntent } from "../shared/SiteIntent";
import type { SiteReply } from "../shared/SiteReply";
import { answerStart } from "./answerStart";
import { changeEmail } from "./changeEmail";
import { changeIcon } from "./changeIcon";
import { changeUsername } from "./changeUsername";
import { confirmEmail } from "./confirmEmail";
import { createRoom } from "./createRoom";
import { deleteAccount } from "./deleteAccount";
import { findLogin } from "./findLogin";
import { joinRoom } from "./joinRoom";
import { logIn } from "./logIn";
import { logOut } from "./logOut";
import { makeGuest } from "./makeGuest";
import { passesHumanCheck } from "./passesHumanCheck";
import { rejectedMessage } from "./rejectedMessage";
import { requestReset } from "./requestReset";
import { resendConfirmation } from "./resendConfirmation";
import { resetPassword } from "./resetPassword";
import { signUp } from "./signUp";
import type { SiteCall } from "./SiteCall";
import { siteViewMessage } from "./siteViewMessage";
import { siteViewOf } from "./siteViewOf";
import { visitorViewMessage } from "./visitorViewMessage";

const TYPES_WITHOUT_LOGIN = [
  "make_guest",
  "sign_up",
  "confirm_email",
  "log_in",
  "request_reset",
  "reset_password",
] as const;

type IntentWithoutLogin = Extract<
  SiteIntent,
  { readonly type: (typeof TYPES_WITHOUT_LOGIN)[number] }
>;

type AccountIntent = Exclude<SiteIntent, IntentWithoutLogin>;

function needsNoLogin(intent: SiteIntent): intent is IntentWithoutLogin {
  return TYPES_WITHOUT_LOGIN.some((type) => type === intent.type);
}

async function handleIntentWithoutLogin(
  env: Env,
  intent: IntentWithoutLogin,
  call: SiteCall,
): Promise<SiteReply> {
  switch (intent.type) {
    case "make_guest":
      return makeGuest(env, intent);
    case "sign_up":
      return signUp(env, intent, call.siteAddress);
    case "confirm_email":
      return confirmEmail(env, intent);
    case "log_in":
      return logIn(env, intent);
    case "request_reset":
      return requestReset(env, intent, call);
    case "reset_password":
      return resetPassword(env, intent);
  }
}

async function handleAccountIntent(
  env: Env,
  intent: AccountIntent,
  call: SiteCall,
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
      return resendConfirmation(env, account, call.siteAddress);
    case "change_email":
      return changeEmail(env, account, intent, call.siteAddress);
    case "change_username":
      return changeUsername(env, account, intent);
    case "change_icon":
      return changeIcon(env, account, intent);
    case "log_out":
      return logOut(env, login.value);
    case "delete_account":
      return deleteAccount(env, account, intent);
  }
}

export async function handleSiteIntent(env: Env, raw: string, call: SiteCall): Promise<SiteReply> {
  const parsed = parseSiteIntent(raw);
  if (!parsed.ok) {
    return rejectedMessage(null, parsed.error);
  }
  const intent = parsed.value;
  if (intent.type === "open_site" && intent.token === undefined) {
    return visitorViewMessage(env.DB);
  }
  return needsNoLogin(intent)
    ? handleIntentWithoutLogin(env, intent, call)
    : handleAccountIntent(env, intent, call);
}
