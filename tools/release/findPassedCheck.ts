import type { CommandRunner } from "./CommandRunner.ts";
import type { PassedCheck } from "./PassedCheck.ts";
import { PATHS_WITHOUT_CHECK } from "./PATHS_WITHOUT_CHECK.ts";
import { RELEASE_SETTINGS } from "./RELEASE_SETTINGS.ts";

const { checkWorkflow, commitsSearchedForCheck } = RELEASE_SETTINGS;
const PASSED_RUNS = `repos/{owner}/{repo}/actions/workflows/${checkWorkflow}/runs?status=success&per_page=100`;

function wordsOf(output: string): ReadonlyArray<string> {
  return output.split(/\s+/).filter((word) => word !== "");
}

function hasSameCode(run: CommandRunner, commit: string): boolean {
  const excluded = PATHS_WITHOUT_CHECK.map((path) => `:(exclude,glob)${path}`);
  return run("git", ["diff", "--quiet", "--no-renames", commit, "HEAD", "--", ".", ...excluded])
    .isDone;
}

export function findPassedCheck(run: CommandRunner): PassedCheck {
  const passed = run("gh", ["api", PASSED_RUNS, "--jq", ".workflow_runs[].head_sha"]);
  const history = run("git", [
    "rev-list",
    `--max-count=${String(commitsSearchedForCheck)}`,
    "HEAD",
  ]);
  if (!passed.isDone || !history.isDone) {
    return { kind: "no_answer" };
  }
  const passedCommits = wordsOf(passed.output);
  const commit = wordsOf(history.output).find(
    (candidate) => passedCommits.includes(candidate) && hasSameCode(run, candidate),
  );
  return commit === undefined ? { kind: "none" } : { kind: "found", commit };
}
