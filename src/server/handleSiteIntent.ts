import { parseSiteIntent } from "../shared/parseSiteIntent";
import type { SiteIntent } from "../shared/SiteIntent";
import type { SiteReply } from "../shared/SiteReply";
import { answerStart } from "./answerStart";
import { createRoom } from "./createRoom";
import { findLogin } from "./findLogin";
import { joinRoom } from "./joinRoom";
import { logOut } from "./logOut";
import { makeGuest } from "./makeGuest";
import { passesHumanCheck } from "./passesHumanCheck";
import { rejectedMessage } from "./rejectedMessage";
import { siteViewMessage } from "./siteViewMessage";
import { siteViewOf } from "./siteViewOf";
import { visitorViewMessage } from "./visitorViewMessage";

type AccountIntent = Exclude<SiteIntent, { readonly type: "make_guest" }>;

async function handleAccountIntent(env: Env, intent: AccountIntent): Promise<SiteReply> {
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
    case "log_out":
      return logOut(env, login.value);
  }
}

export async function handleSiteIntent(env: Env, raw: string): Promise<SiteReply> {
  const parsed = parseSiteIntent(raw);
  if (!parsed.ok) {
    return rejectedMessage(null, parsed.error);
  }
  const intent = parsed.value;
  if (intent.type === "open_site" && intent.token === undefined) {
    return visitorViewMessage(env.DB);
  }
  return intent.type === "make_guest" ? makeGuest(env, intent) : handleAccountIntent(env, intent);
}
