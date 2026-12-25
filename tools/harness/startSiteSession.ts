import type { DriverSession } from "../../kit/tools/harness-runner/DriverSession.ts";
import { noteSentEmails } from "./noteSentEmails.ts";
import { readSiteStep } from "./readSiteStep.ts";
import { readSiteThen } from "./readSiteThen.ts";
import { runSiteStep } from "./runSiteStep.ts";
import { seedSiteGiven } from "./seedSiteGiven.ts";
import type { SiteContext } from "./SiteContext.ts";
import { SITE_SERVER } from "./SITE_SERVER.ts";
import { siteTables } from "./siteTables.ts";

export async function startSiteSession(
  given: Readonly<Record<string, unknown>>,
): Promise<DriverSession> {
  const context: SiteContext = {
    server: await SITE_SERVER.startFresh(),
    startedAt: Date.now(),
    accounts: new Map(),
    stepReplies: [],
    lastReplyTo: new Map(),
    emails: [],
    exportedLogs: [],
    problems: [],
  };
  await seedSiteGiven(context, given);
  context.stepReplies.length = 0;

  return {
    runStep: async (step) => {
      const siteStep = readSiteStep(step);
      const before = await siteTables(context.server);
      const reply = await runSiteStep(context, siteStep);
      context.stepReplies.push(reply);
      const by = "as" in siteStep ? siteStep.as : null;
      noteSentEmails(context, by);
      if (by !== null) {
        context.lastReplyTo.set(by, reply);
      }
      const isRejected = reply !== null && !["guest_made", "logged_in", "site_view", "logged_out", "email_confirmed", "reset_requested", "accepted", "chat_sent", "replay_exported", "maintenance_switched"].includes(reply);
      if (isRejected && (await siteTables(context.server)) !== before) {
        context.problems.push(`the rejected step ${JSON.stringify(step)} changed the site's tables`);
      }
    },
    readThen: async (field, expected) => readSiteThen(context, field, expected),
    problems: () => context.problems,
  };
}
