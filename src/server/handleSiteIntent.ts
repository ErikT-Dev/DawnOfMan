import { parseSiteIntent } from "../shared/parseSiteIntent";
import type { SiteIntent } from "../shared/SiteIntent";
import type { SiteReply } from "../shared/SiteReply";
import { changeEmail } from "./changeEmail";
import { changeIcon } from "./changeIcon";
import { changeUsername } from "./changeUsername";
import { confirmEmail } from "./confirmEmail";
import { deleteAccount } from "./deleteAccount";
import { findLogin } from "./findLogin";
import { handleRoomIntent } from "./handleRoomIntent";
import { isRoomIntent } from "./isRoomIntent";
import { logIn } from "./logIn";
import { logOut } from "./logOut";
import { makeGuest } from "./makeGuest";
import { openHistory } from "./openHistory";
import { openRecord } from "./openRecord";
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
  "open_history",
  "open_record",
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
    case "open_history":
      return openHistory(env.DB, intent);
    case "open_record":
      return openRecord(env.DB, intent);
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
  if (isRoomIntent(intent)) {
    return handleRoomIntent(env, account, intent);
  }
  switch (intent.type) {
    case "open_site":
      return siteViewMessage(await siteViewOf(env.DB, account));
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
