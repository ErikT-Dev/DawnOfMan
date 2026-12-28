import * as v from "valibot";
import { readJson } from "../../src/shared/readJson.ts";
import type { CommandRunner } from "./CommandRunner.ts";
import { RELEASE_SETTINGS } from "./RELEASE_SETTINGS.ts";
import type { WorkflowRun } from "./WorkflowRun.ts";

const { deployWorkflow, secretVariable, siteSecretWorkflow } = RELEASE_SETTINGS;

const RUNS_SCHEMA = v.object({
  workflow_runs: v.array(
    v.object({
      path: v.string(),
      status: v.string(),
      conclusion: v.nullable(v.string()),
      run_started_at: v.string(),
      html_url: v.string(),
    }),
  ),
});

const SECRETS_SCHEMA = v.array(v.object({ name: v.string(), updatedAt: v.string() }));

function readAnswer(run: CommandRunner, parameters: ReadonlyArray<string>): unknown {
  const { isDone, output } = run("gh", parameters);
  const read = readJson(output);
  return isDone && read.ok ? read.value : null;
}

function siteSecretProblem(
  runs: ReadonlyArray<WorkflowRun>,
  secretStoredAt: string,
): string | null {
  const latest = runs
    .filter(({ path }) => path.startsWith(siteSecretWorkflow))
    .reduce<WorkflowRun | null>(
      (newest, run) =>
        newest === null || Date.parse(run.run_started_at) > Date.parse(newest.run_started_at)
          ? run
          : newest,
      null,
    );
  if (latest === null || Date.parse(latest.run_started_at) <= Date.parse(secretStoredAt)) {
    return `GitHub's copy of the site's secret has not been tried since it was stored. The workflow ${siteSecretWorkflow} tries it at every push to a phase branch that starts the branch check.`;
  }
  if (latest.status !== "completed") {
    return `GitHub is still trying its copy of the site's secret: ${latest.html_url}`;
  }
  return latest.conclusion === "success"
    ? null
    : `GitHub's copy of the site's secret did not open the live site: ${latest.html_url}`;
}

export function findGitHubProblem(run: CommandRunner): string | null {
  const answer = v.safeParse(
    RUNS_SCHEMA,
    readAnswer(run, ["api", "repos/{owner}/{repo}/actions/runs?per_page=100"]),
  );
  const secrets = v.safeParse(
    SECRETS_SCHEMA,
    readAnswer(run, ["secret", "list", "--json", "name,updatedAt"]),
  );
  if (!answer.success || !secrets.success) {
    return "GitHub did not say which runs and secrets it has. Try gh auth status.";
  }
  const runs = answer.output.workflow_runs;
  const unfinished = runs.find(
    ({ path, status }) => path.startsWith(deployWorkflow) && status !== "completed",
  );
  if (unfinished !== undefined) {
    return `a Deploy run has not finished: ${unfinished.html_url}`;
  }
  const secret = secrets.output.find(({ name }) => name === secretVariable);
  return secret === undefined
    ? `GitHub has no secret named ${secretVariable}, so the deploy could not switch maintenance off.`
    : siteSecretProblem(runs, secret.updatedAt);
}
