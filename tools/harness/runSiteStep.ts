import * as v from "valibot";
import { ACCOUNT_STEP_ACTIONS } from "./ACCOUNT_STEP_ACTIONS.ts";
import { accountNamed } from "./accountNamed.ts";
import type { AccountStep } from "./AccountStep.ts";
import { completeRawIntent } from "./completeRawIntent.ts";
import { connectAccount } from "./connectAccount.ts";
import { describeSiteReply } from "./describeSiteReply.ts";
import { disconnectAccount } from "./disconnectAccount.ts";
import { humanCheckField } from "./humanCheckField.ts";
import { moveSiteTimesBack } from "./moveSiteTimesBack.ts";
import { postAs } from "./postAs.ts";
import { postRawIntent } from "./postRawIntent.ts";
import { runAccountStep } from "./runAccountStep.ts";
import { sendChat } from "./sendChat.ts";
import { SITE_TABS } from "./SITE_TABS.ts";
import type { SiteContext } from "./SiteContext.ts";
import type { SiteStep } from "./SiteStep.ts";
import { withStepToken } from "./withStepToken.ts";

type PlayerStep = Exclude<
  SiteStep,
  AccountStep | { readonly action: "wait" | "send_raw" | "run_daily_cleanup" }
>;

type OpenSiteStep = Extract<PlayerStep, { readonly action: "open_site" }>;

const CLEANUP_RESULT_SCHEMA = v.object({ outcome: v.string() });

function isAccountStep(step: AccountStep | PlayerStep): step is AccountStep {
  return ACCOUNT_STEP_ACTIONS.some((action) => action === step.action);
}

async function openSite(
  context: SiteContext,
  { as: name, tab }: OpenSiteStep,
): Promise<string | null> {
  const { token } = accountNamed(context, name);
  const reply = token === null ? null : await postAs(context, name, "open_site");
  await SITE_TABS.open(context.server, { name, tab }, reply?.type === "site_view" ? token : null);
  return reply === null ? null : describeSiteReply(reply);
}

async function runPlayerStep(context: SiteContext, step: PlayerStep): Promise<string | null> {
  switch (step.action) {
    case "open_site":
      return openSite(context, step);
    case "create_room":
      return describeSiteReply(
        await postAs(context, step.as, "create_room", {
          isPublic: step.public,
          size: step.size,
          ...humanCheckField(step.human_check),
        }),
      );
    case "join_room":
    case "leave_room":
      return describeSiteReply(await postAs(context, step.as, step.action, { code: step.code }));
    case "set_room_size":
      return describeSiteReply(
        await postAs(context, step.as, "set_room_size", { code: step.code, size: step.size }),
      );
    case "answer_start":
      return describeSiteReply(
        await postAs(context, step.as, "answer_start", { answer: step.answer }),
      );
    case "send_chat":
      return sendChat(context, step.as, step.text);
    case "connect":
      return connectAccount(context, step.as);
    case "disconnect":
      await disconnectAccount(context, step.as, step.tab);
      return null;
  }
}

async function runDailyCleanup(context: SiteContext): Promise<string | null> {
  const result: unknown = await context.server.getWorker().scheduled({ cron: "10 0 * * *" });
  const { outcome } = v.parse(CLEANUP_RESULT_SCHEMA, result);
  return outcome === "ok" ? null : `the daily cleanup ended with ${outcome}`;
}

export async function runSiteStep(context: SiteContext, step: SiteStep): Promise<string | null> {
  if (step.action === "wait") {
    await moveSiteTimesBack(context.server, step.seconds);
    return null;
  }
  if (step.action === "run_daily_cleanup") {
    return runDailyCleanup(context);
  }
  if (step.action === "send_raw") {
    const { token } = accountNamed(context, step.as);
    return describeSiteReply(
      await postRawIntent(context.server, completeRawIntent(step.raw, token)),
    );
  }
  return withStepToken(context, step.as, step.token, async () =>
    isAccountStep(step) ? runAccountStep(context, step) : runPlayerStep(context, step),
  );
}
