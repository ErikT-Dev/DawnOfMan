import { countText } from "../../src/client/countText.ts";
import { switchMaintenanceOn } from "../../src/client/switchMaintenanceOn.ts";
import type { MaintenanceAnswer } from "../../src/hosts/MaintenanceAnswer.ts";
import type { MaintenanceState } from "../../src/shared/MaintenanceState.ts";
import type { PushOutcome } from "./PushOutcome.ts";
import { RELEASE_SETTINGS } from "./RELEASE_SETTINGS.ts";
import type { ReleaseHost } from "./ReleaseHost.ts";
import { siteFailureText } from "./siteFailureText.ts";
import { switchMaintenanceOff } from "./switchMaintenanceOff.ts";

const STOPPED_BY_HAND = "it was stopped by hand.";

function matchesText({ inProgress, testMatchesInProgress }: MaintenanceState): string {
  const matches = countText(inProgress, "running match", "running matches");
  const testMatches = countText(testMatchesInProgress, "test match", "test matches");
  return `${matches} and ${testMatches}`;
}

function closingProblem(answer: MaintenanceAnswer): string | null {
  if (!answer.ok) {
    return siteFailureText(answer.error);
  }
  if (!answer.value.isUnderMaintenance) {
    return "the live site answers that maintenance is off.";
  }
  const { openRooms } = answer.value;
  return openRooms === 0
    ? null
    : `${countText(openRooms, "room does", "rooms do")} not close. The deploy would interrupt what is played there.`;
}

async function closeEveryRoom({
  say,
  askSite,
  isStopRequested,
}: ReleaseHost): Promise<string | null> {
  try {
    const answer = await switchMaintenanceOn(
      async () =>
        isStopRequested()
          ? { ok: false, error: "unreachable" }
          : askSite({ isUnderMaintenance: true }),
      ({ openRooms }) => {
        say(`Closing the open rooms: ${String(openRooms)} left.`);
      },
    );
    return isStopRequested() ? STOPPED_BY_HAND : closingProblem(answer);
  } catch {
    return "something unexpected went wrong while the rooms were being closed.";
  }
}

async function stopRelease(
  { say, askSite }: ReleaseHost,
  reason: string,
  wasUnderMaintenance: boolean,
): Promise<false> {
  say(`The release stopped and nothing was pushed: ${reason}`);
  if (wasUnderMaintenance) {
    say("Maintenance was already on before this release, so it stays on.");
    return false;
  }
  await switchMaintenanceOff(askSite, say);
  return false;
}

function reportPush(say: ReleaseHost["say"], outcome: Exclude<PushOutcome, "not_pushed">): boolean {
  if (outcome === "pushed") {
    say("Pushed. Maintenance is on until the Deploy workflow has put the new version live.");
    return true;
  }
  say("MAINTENANCE IS STILL ON: git push failed and GitHub does not say whether it arrived.");
  say(
    `If a Deploy run started, it switches maintenance off. If none did: ${RELEASE_SETTINGS.switchOffCommand}`,
  );
  return false;
}

export async function release(host: ReleaseHost): Promise<boolean> {
  const { say, findProblem, askSite, push } = host;
  const problem = findProblem();
  if (problem !== null) {
    say(`Nothing was released, and the site was left as it is: ${problem}`);
    return false;
  }
  const before = await askSite(null);
  if (!before.ok) {
    say(`Nothing was released, and the site was left as it is: ${siteFailureText(before.error)}`);
    return false;
  }
  if (host.isStopRequested()) {
    say(`Nothing was released, and the site was left as it is: ${STOPPED_BY_HAND}`);
    return false;
  }
  const wasUnderMaintenance = before.value.isUnderMaintenance;
  say(`Going on: ${matchesText(before.value)}. Switching maintenance on.`);
  say(`If this command is cut off now, switch it off with: ${RELEASE_SETTINGS.switchOffCommand}`);
  const closing = await closeEveryRoom(host);
  if (closing !== null) {
    return stopRelease(host, closing, wasUnderMaintenance);
  }
  say(`Closed ${matchesText(before.value)}. Saved games can be continued after the deploy.`);
  const outcome = await push();
  return outcome === "not_pushed"
    ? stopRelease(host, "git push failed.", wasUnderMaintenance)
    : reportPush(say, outcome);
}
