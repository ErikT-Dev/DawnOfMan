import { parseSiteIntent } from "../shared/parseSiteIntent";
import type { SiteIntent } from "../shared/SiteIntent";
import type { SiteReply } from "../shared/SiteReply";
import { answerStart } from "./answerStart";
import { createRoom } from "./createRoom";
import { findAccount } from "./findAccount";
import { joinRoom } from "./joinRoom";
import { makeGuest } from "./makeGuest";
import { rejectedMessage } from "./rejectedMessage";
import { siteViewMessage } from "./siteViewMessage";
import { siteViewOf } from "./siteViewOf";

type AccountIntent = Exclude<SiteIntent, { readonly type: "make_guest" }>;

async function handleAccountIntent(env: Env, intent: AccountIntent): Promise<SiteReply> {
  const account = await findAccount(env.DB, { token: intent.token });
  if (account === null) {
    return rejectedMessage(null, "invalid_token");
  }
  switch (intent.type) {
    case "open_site":
      return siteViewMessage(await siteViewOf(env.DB, account));
    case "create_room":
      return createRoom(env.DB, account, intent);
    case "join_room":
      return joinRoom(env.DB, account, intent.code);
    case "answer_start":
      return answerStart(env, account, intent);
  }
}

export async function handleSiteIntent(env: Env, raw: string): Promise<SiteReply> {
  const parsed = parseSiteIntent(raw);
  if (!parsed.ok) {
    return rejectedMessage(null, parsed.error);
  }
  const intent = parsed.value;
  return intent.type === "make_guest"
    ? makeGuest(env.DB, intent.username)
    : handleAccountIntent(env, intent);
}
