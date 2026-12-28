import type { CommandRunner } from "./CommandRunner.ts";
import type { PushOutcome } from "./PushOutcome.ts";
import { RELEASE_SETTINGS } from "./RELEASE_SETTINGS.ts";

const { branch } = RELEASE_SETTINGS;

export function pushMaster(run: CommandRunner, say: (line: string) => void): PushOutcome {
  const pushed = run("git", ["push", "origin", branch]);
  if (pushed.isDone) {
    return "pushed";
  }
  say(pushed.errors.trim());
  const onGitHub = run("git", ["ls-remote", "origin", `refs/heads/${branch}`]);
  const here = run("git", ["rev-parse", "HEAD"]);
  if (!onGitHub.isDone || !here.isDone || here.output.trim() === "") {
    return "unknown";
  }
  return onGitHub.output.startsWith(here.output.trim()) ? "pushed" : "not_pushed";
}
