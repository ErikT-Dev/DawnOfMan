import { parseCreateTestRoomIntent } from "../shared/parseCreateTestRoomIntent";
import type { SiteReply } from "../shared/SiteReply";
import { TEST_ROOMS_PATH } from "../shared/TEST_ROOMS_PATH";
import { createTestRoom } from "./createTestRoom";
import { findLogin } from "./findLogin";
import { hasSiteSecret } from "./hasSiteSecret";
import { notFound } from "./notFound";
import { rejectedMessage } from "./rejectedMessage";
import { siteReplyResponse } from "./siteReplyResponse";

async function replyTo(env: Env, raw: string): Promise<SiteReply> {
  const intent = parseCreateTestRoomIntent(raw);
  if (!intent.ok) {
    return rejectedMessage(null, intent.error);
  }
  const login = await findLogin(env.DB, intent.value.token ?? null, Date.now());
  return login.ok
    ? createTestRoom(env, login.value.account, intent.value.size)
    : rejectedMessage(null, login.error);
}

export async function answerTestRoomRequest(request: Request, env: Env): Promise<Response | null> {
  if (new URL(request.url).pathname !== TEST_ROOMS_PATH || request.method !== "POST") {
    return null;
  }
  return (await hasSiteSecret(request, env))
    ? siteReplyResponse(await replyTo(env, await request.text()))
    : notFound();
}
