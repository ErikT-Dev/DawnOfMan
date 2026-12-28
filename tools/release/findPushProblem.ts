import type { CommandRunner } from "./CommandRunner.ts";
import { RELEASE_SETTINGS } from "./RELEASE_SETTINGS.ts";
import { startsDeploy } from "./startsDeploy.ts";

const { branch } = RELEASE_SETTINGS;

export function findPushProblem(
  run: CommandRunner,
  ignoredPaths: ReadonlyArray<string>,
): string | null {
  if (run("git", ["rev-parse", "--abbrev-ref", "HEAD"]).output.trim() !== branch) {
    return `${branch} is not checked out. Merge the phase into it first.`;
  }
  const uncommitted = run("git", ["status", "--porcelain", "--", ".", ":(exclude)docs"]);
  if (!uncommitted.isDone || uncommitted.output.trim() !== "") {
    return "there are changes outside docs/ that are not committed.";
  }
  const fetched = run("git", ["fetch", "--quiet", "origin", branch]);
  if (!fetched.isDone) {
    return `git could not read GitHub's ${branch}.\n${fetched.errors.trim()}`;
  }
  const changed = run("git", [
    "diff",
    "--name-only",
    "--no-renames",
    "-z",
    `origin/${branch}`,
    "HEAD",
  ]);
  if (!changed.isDone) {
    return `git could not compare ${branch} with GitHub's.\n${changed.errors.trim()}`;
  }
  const changedPaths = changed.output.split("\0").filter((path) => path !== "");
  if (!startsDeploy(changedPaths, ignoredPaths)) {
    return "nothing that is not pushed yet would start a deploy. Push it with git push alone.";
  }
  const tried = run("git", ["push", "--dry-run", "origin", branch]);
  return tried.isDone ? null : `GitHub would refuse the push.\n${tried.errors.trim()}`;
}
