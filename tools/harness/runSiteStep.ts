import * as v from "valibot";
import { ACCOUNT_STEP_ACTIONS } from "./ACCOUNT_STEP_ACTIONS.ts";
import { accountIdNamed } from "./accountIdNamed.ts";
import { accountNamed } from "./accountNamed.ts";
import type { AccountStep } from "./AccountStep.ts";
import { askForMaintenancePass } from "./askForMaintenancePass.ts";
import { completeRawIntent } from "./completeRawIntent.ts";
import { connectAccount } from "./connectAccount.ts";
import { createTestRoom } from "./createTestRoom.ts";
import { describeSiteReply } from "./describeSiteReply.ts";
import { disconnectAccount } from "./disconnectAccount.ts";
import { exportRoomReplay } from "./exportRoomReplay.ts";
import { forgetRemovedPlayers } from "./forgetRemovedPlayers.ts";
import { humanCheckField } from "./humanCheckField.ts";
import { isSiteClosedTo } from "./isSiteClosedTo.ts";
import { playMatchStep } from "./playMatchStep.ts";
import { postAs } from "./postAs.ts";
import { postRawIntent } from "./postRawIntent.ts";
import { runAccountStep } from "./runAccountStep.ts";
import { ROOM_REQUEST_ACTIONS } from "./ROOM_REQUEST_ACTIONS.ts";
import type { RoomRequestStep } from "./RoomRequestStep.ts";
import { runCloseVoteStep } from "./runCloseVoteStep.ts";
import { runRoomRequestStep } from "./runRoomRequestStep.ts";
import { SITE_TABS } from "./SITE_TABS.ts";
import type { SiteContext } from "./SiteContext.ts";
import type { SiteReply } from "./SiteReply.ts";
import type { SiteStep } from "./SiteStep.ts";
import { switchMaintenance } from "./switchMaintenance.ts";
import { waitOnSite } from "./waitOnSite.ts";
import { withStepToken } from "./withStepToken.ts";

type PlayerStep = Exclude<
  SiteStep,
  AccountStep | RoomRequestStep | { readonly action: "wait" | "send_raw" | "run_daily_cleanup" | "export_replay" | "switch_maintenance" }
>;

type OpenSiteStep = Extract<PlayerStep, { readonly action: "open_site" }>;

type CreateRoomStep = Extract<PlayerStep, { readonly action: "create_room" }>;

const CODE_ACTIONS = ["join_room", "leave_room", "leave_match", "continue_game"] as const;

type CodeStep = Extract<PlayerStep, { readonly action: (typeof CODE_ACTIONS)[number] }>;

const FIRST_TAB = 1;

const CLEANUP_RESULT_SCHEMA = v.object({ outcome: v.string() });

function isAccountStep(step: AccountStep | RoomRequestStep | PlayerStep): step is AccountStep {
  return ACCOUNT_STEP_ACTIONS.some((action) => action === step.action);
}

function isRoomRequestStep(step: RoomRequestStep | PlayerStep): step is RoomRequestStep {
  return ROOM_REQUEST_ACTIONS.some((action) => action === step.action);
}

function isCodeStep(step: PlayerStep): step is CodeStep {
  return CODE_ACTIONS.some((action) => action === step.action);
}

async function openSite(
  context: SiteContext,
  { as: name, tab }: OpenSiteStep,
): Promise<string | null> {
  const account = accountNamed(context, name);
  const { token } = account;
  const reply = token === null ? null : await postAs(context, name, "open_site");
  if (!(await isSiteClosedTo(context.server, account))) {
    await SITE_TABS.open(context.server, { name, tab }, reply?.type === "site_view" ? account : { ...account, token: null });
  }
  return reply === null ? null : describeSiteReply(reply);
}

async function enterRoom(
  context: SiteContext,
  name: string,
  reply: SiteReply,
): Promise<string> {
  if (reply.type === "site_view") {
    await forgetRemovedPlayers(context);
    await connectAccount(context, name, FIRST_TAB);
  }
  return describeSiteReply(reply);
}

async function createRoom(context: SiteContext, step: CreateRoomStep): Promise<string> {
  const { as: name, public: isPublic, size, secret: hasSecret, human_check: isHuman } = step;
  if (hasSecret) {
    await askForMaintenancePass(context, name);
  }
  const fields = { isPublic, size, ...humanCheckField(isHuman) };
  return enterRoom(context, name, await postAs(context, name, "create_room", fields));
}

async function leavePlace(context: SiteContext, reply: SiteReply): Promise<string> {
  await forgetRemovedPlayers(context);
  return describeSiteReply(reply);
}

async function runCodeStep(
  context: SiteContext,
  { as: name, action, code }: CodeStep,
): Promise<string> {
  const reply = await postAs(context, name, action, { code });
  return action === "leave_room" || action === "leave_match"
    ? leavePlace(context, reply)
    : enterRoom(context, name, reply);
}

async function runPlayerStep(context: SiteContext, step: PlayerStep): Promise<string | null> {
  if (isCodeStep(step)) {
    return runCodeStep(context, step);
  }
  switch (step.action) {
    case "open_site":
      return openSite(context, step);
    case "create_room":
      return createRoom(context, step);
    case "create_test_room": {
      const reply = await createTestRoom(context, {
        name: step.as,
        size: step.size,
        hasSecret: step.secret,
      });
      return reply === null ? "address_not_found" : enterRoom(context, step.as, reply);
    }
    case "set_room_size":
      return describeSiteReply(
        await postAs(context, step.as, "set_room_size", { code: step.code, size: step.size }),
      );
    case "answer_start":
      return leavePlace(
        context,
        await postAs(context, step.as, "answer_start", { answer: step.answer }),
      );
    case "call_close_vote":
    case "answer_close_vote":
      return leavePlace(context, await runCloseVoteStep(context, step));
    case "connect":
      return connectAccount(context, step.as, step.tab);
    case "play":
      return playMatchStep(context, step);
    case "open_history":
      return describeSiteReply(
        await postAs(context, step.as, "open_history", {
          player: await accountIdNamed(context.server, step.target),
          after: null,
        }),
      );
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
    await waitOnSite(context, step.seconds);
    return null;
  }
  if (step.action === "run_daily_cleanup") {
    return runDailyCleanup(context);
  }
  if (step.action === "export_replay") {
    return exportRoomReplay(context, step.code, step.secret);
  }
  if (step.action === "switch_maintenance") {
    return switchMaintenance(context, step.secret);
  }
  if (step.action === "send_raw") {
    const { token } = accountNamed(context, step.as);
    return describeSiteReply(
      await postRawIntent(context.server, completeRawIntent(step.raw, token)),
    );
  }
  return withStepToken(context, step.as, step.token, async () => {
    if (isAccountStep(step)) {
      return runAccountStep(context, step);
    }
    return isRoomRequestStep(step)
      ? runRoomRequestStep(context, step)
      : runPlayerStep(context, step);
  });
}
