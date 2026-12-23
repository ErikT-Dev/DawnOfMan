import { accountNamed } from "./accountNamed.ts";
import { connectAccount } from "./connectAccount.ts";
import { describeSiteReply } from "./describeSiteReply.ts";
import { disconnectAccount } from "./disconnectAccount.ts";
import { humanCheckField } from "./humanCheckField.ts";
import { keepAccount } from "./keepAccount.ts";
import { linkTokenFor } from "./linkTokenFor.ts";
import { logAccountOut } from "./logAccountOut.ts";
import { moveSiteTimesBack } from "./moveSiteTimesBack.ts";
import { postRawIntent } from "./postRawIntent.ts";
import { postAs } from "./postAs.ts";
import { sendChat } from "./sendChat.ts";
import type { SiteContext } from "./SiteContext.ts";
import type { SiteStep } from "./SiteStep.ts";
import { withStepToken } from "./withStepToken.ts";

type PlayerStep = Exclude<SiteStep, { readonly action: "wait" | "send_raw" }>;

type SignUpStep = Extract<SiteStep, { readonly action: "sign_up" }>;

type LogInStep = Extract<SiteStep, { readonly action: "log_in" }>;

type ConfirmEmailStep = Extract<SiteStep, { readonly action: "confirm_email" }>;

type MakeGuestStep = Extract<SiteStep, { readonly action: "make_guest" }>;

async function makeGuest(context: SiteContext, step: MakeGuestStep): Promise<string> {
  const { as: name, username, human_check: isHuman } = step;
  const reply = await postAs(context, name, "make_guest", {
    username,
    ...humanCheckField(isHuman),
  });
  if (reply.type === "guest_made") {
    keepAccount(context, { ...accountNamed(context, name), token: reply.token });
  }
  return describeSiteReply(reply);
}

async function signUp(context: SiteContext, step: SignUpStep): Promise<string> {
  const { as: name, username, email, password, human_check: isHuman } = step;
  const reply = await postAs(context, name, "sign_up", {
    ...(username === undefined ? {} : { username }),
    email,
    password,
    ...humanCheckField(isHuman),
  });
  if ("view" in reply) {
    const token = "token" in reply ? reply.token : accountNamed(context, name).token;
    const account = { ...accountNamed(context, name), token };
    keepAccount(context, account);
    keepAccount(context, { ...account, name: reply.view.username });
  }
  return describeSiteReply(reply);
}

async function logIn(context: SiteContext, step: LogInStep): Promise<string> {
  const { as: name, username, email, password, human_check: isHuman } = step;
  const reply = await postAs(context, name, "log_in", {
    usernameOrEmail: username ?? email,
    password,
    ...humanCheckField(isHuman),
  });
  if (reply.type === "logged_in") {
    keepAccount(context, { ...accountNamed(context, name), token: reply.token });
  }
  return describeSiteReply(reply);
}

async function confirmEmail(context: SiteContext, step: ConfirmEmailStep): Promise<string> {
  const { as: name, link: kind, stale: isStale } = step;
  const linkToken = linkTokenFor(context, { by: name, kind, isStale });
  return describeSiteReply(await postAs(context, name, "confirm_email", { linkToken }));
}

async function openSite(context: SiteContext, name: string): Promise<string | null> {
  return accountNamed(context, name).token === null
    ? null
    : describeSiteReply(await postAs(context, name, "open_site"));
}

async function runPlayerStep(context: SiteContext, step: PlayerStep): Promise<string | null> {
  switch (step.action) {
    case "open_site":
      return openSite(context, step.as);
    case "make_guest":
      return makeGuest(context, step);
    case "sign_up":
      return signUp(context, step);
    case "confirm_email":
      return confirmEmail(context, step);
    case "resend_confirmation":
      return describeSiteReply(
        await postAs(context, step.as, "resend_confirmation", humanCheckField(step.human_check)),
      );
    case "log_in":
      return logIn(context, step);
    case "create_room":
      return describeSiteReply(
        await postAs(context, step.as, "create_room", {
          isPublic: step.public,
          size: step.size,
          ...humanCheckField(step.human_check),
        }),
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
    case "log_out":
      return logAccountOut(context, step.as);
  }
}

export async function runSiteStep(context: SiteContext, step: SiteStep): Promise<string | null> {
  if (step.action === "wait") {
    await moveSiteTimesBack(context.server, step.seconds);
    return null;
  }
  if (step.action === "send_raw") {
    return describeSiteReply(await postRawIntent(context.server, step.raw));
  }
  return withStepToken(context, step.as, step.token, async () => runPlayerStep(context, step));
}
