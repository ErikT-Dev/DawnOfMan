import { accountNamed } from "./accountNamed.ts";
import { connectAccount } from "./connectAccount.ts";
import { describeSiteReply } from "./describeSiteReply.ts";
import { disconnectAccount } from "./disconnectAccount.ts";
import { keepAccount } from "./keepAccount.ts";
import { postAs } from "./postAs.ts";
import { sendChat } from "./sendChat.ts";
import type { SiteContext } from "./SiteContext.ts";
import type { SiteStep } from "./SiteStep.ts";

async function makeGuest(context: SiteContext, name: string, username: string): Promise<string> {
  const reply = await postAs(context, name, "make_guest", { username });
  if (reply.type === "guest_made") {
    keepAccount(context, { ...accountNamed(context, name), token: reply.token });
  }
  return describeSiteReply(reply);
}

async function openSite(context: SiteContext, name: string): Promise<string | null> {
  return accountNamed(context, name).token === null
    ? null
    : describeSiteReply(await postAs(context, name, "open_site"));
}

export async function runSiteStep(context: SiteContext, step: SiteStep): Promise<string | null> {
  switch (step.action) {
    case "open_site":
      return openSite(context, step.as);
    case "make_guest":
      return makeGuest(context, step.as, step.username);
    case "create_room":
      return describeSiteReply(
        await postAs(context, step.as, "create_room", { isPublic: step.public, size: step.size }),
      );
    case "join_room":
      return describeSiteReply(await postAs(context, step.as, "join_room", { code: step.code }));
    case "answer_start":
      return describeSiteReply(
        await postAs(context, step.as, "answer_start", { answer: step.answer }),
      );
    case "send_chat":
      return sendChat(context, step.as, step.text);
    case "connect":
      return connectAccount(context, step.as);
    case "disconnect":
      await disconnectAccount(context, step.as);
      return null;
    case "wait":
      return null;
  }
}
