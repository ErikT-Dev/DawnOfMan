import { accountNamed } from "./accountNamed.ts";
import type { AccountStep } from "./AccountStep.ts";
import { describeSiteReply } from "./describeSiteReply.ts";
import { humanCheckField } from "./humanCheckField.ts";
import { keepAccount } from "./keepAccount.ts";
import { linkTokenFor } from "./linkTokenFor.ts";
import { logAccountOut } from "./logAccountOut.ts";
import { postAs } from "./postAs.ts";
import type { SiteContext } from "./SiteContext.ts";
import { waitForResetEmail } from "./waitForResetEmail.ts";

type SignUpStep = Extract<AccountStep, { readonly action: "sign_up" }>;

type LogInStep = Extract<AccountStep, { readonly action: "log_in" }>;

type ConfirmEmailStep = Extract<AccountStep, { readonly action: "confirm_email" }>;

type EmailStep = Extract<AccountStep, { readonly action: "change_email" | "request_reset" }>;

type ResetPasswordStep = Extract<AccountStep, { readonly action: "reset_password" }>;

type ChangeUsernameStep = Extract<AccountStep, { readonly action: "change_username" }>;

type MakeGuestStep = Extract<AccountStep, { readonly action: "make_guest" }>;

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

async function changeUsername(context: SiteContext, step: ChangeUsernameStep): Promise<string> {
  const { as: name, username } = step;
  const reply = await postAs(context, name, "change_username", { username });
  if ("view" in reply) {
    keepAccount(context, { ...accountNamed(context, name), name: reply.view.username });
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

async function resetPassword(context: SiteContext, step: ResetPasswordStep): Promise<string> {
  const { as: name, link: kind, stale: isStale, password } = step;
  const linkToken = linkTokenFor(context, { by: name, kind, isStale });
  const reply = await postAs(context, name, "reset_password", { linkToken, password });
  if (reply.type === "logged_in") {
    keepAccount(context, { ...accountNamed(context, name), token: reply.token });
  }
  return describeSiteReply(reply);
}

async function askForEmail(context: SiteContext, step: EmailStep): Promise<string> {
  const { as: name, action, email, human_check: isHuman } = step;
  const reply = await postAs(context, name, action, {
    email,
    ...humanCheckField(isHuman),
  });
  if (reply.type === "reset_requested") {
    await waitForResetEmail(context, name);
  }
  return describeSiteReply(reply);
}

export async function runAccountStep(context: SiteContext, step: AccountStep): Promise<string> {
  switch (step.action) {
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
    case "change_email":
    case "request_reset":
      return askForEmail(context, step);
    case "change_username":
      return changeUsername(context, step);
    case "change_icon":
      return describeSiteReply(await postAs(context, step.as, "change_icon", { icon: step.icon }));
    case "reset_password":
      return resetPassword(context, step);
    case "log_in":
      return logIn(context, step);
    case "log_out":
      return logAccountOut(context, step.as, "log_out");
    case "delete_account":
      return logAccountOut(context, step.as, "delete_account", {
        password: step.password,
        ...humanCheckField(step.human_check),
      });
  }
}
