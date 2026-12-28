import type { CommandRunner } from "./CommandRunner.ts";
import type { PushOutcome } from "./PushOutcome.ts";
import { RELEASE_SETTINGS } from "./RELEASE_SETTINGS.ts";

const { branch, pushQuestions, pauseBetweenPushQuestionsMs } = RELEASE_SETTINGS;

function askWhatArrived(run: CommandRunner): PushOutcome {
  const onGitHub = run("git", ["ls-remote", "origin", `refs/heads/${branch}`]);
  const here = run("git", ["rev-parse", "HEAD"]);
  if (!onGitHub.isDone || !here.isDone || here.output.trim() === "") {
    return "unknown";
  }
  return onGitHub.output.startsWith(here.output.trim()) ? "pushed" : "not_pushed";
}

export async function pushMaster(
  run: CommandRunner,
  say: (line: string) => void,
  pause: (milliseconds: number) => Promise<void>,
): Promise<PushOutcome> {
  const pushed = run("git", ["push", "origin", branch]);
  if (pushed.isDone) {
    return "pushed";
  }
  say(pushed.errors.trim());
  say("git push failed. Asking GitHub for half a minute whether it arrived after all.");
  let outcome = askWhatArrived(run);
  for (let asked = 1; asked < pushQuestions && outcome !== "pushed"; asked += 1) {
    await pause(pauseBetweenPushQuestionsMs);
    outcome = askWhatArrived(run);
  }
  return outcome;
}
