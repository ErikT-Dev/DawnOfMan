import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";
import { askUntilAnswered } from "./askUntilAnswered.ts";
import type { CommandRunner } from "./CommandRunner.ts";
import { findGitHubProblem } from "./findGitHubProblem.ts";
import { findPushProblem } from "./findPushProblem.ts";
import { pushMaster } from "./pushMaster.ts";
import { readDeployIgnoredPaths } from "./readDeployIgnoredPaths.ts";
import { startsDeploy } from "./startsDeploy.ts";

const STORED_AT = "2026-01-02T00:00:00Z";
const SECRET_RUN = {
  path: ".github/workflows/site-secret.yml",
  status: "completed",
  conclusion: "success",
  run_started_at: "2026-01-03T00:00:00Z",
  html_url: "secret-run",
};

type Answers = Readonly<Record<string, string | null>>;

function runnerWith(answers: Answers): CommandRunner {
  return (command, parameters) => {
    const line = [command, ...parameters].join(" ");
    const key = Object.keys(answers).find((start) => line.startsWith(start));
    const output = key === undefined ? "" : (answers[key] ?? null);
    return { isDone: output !== null, output: output ?? "", errors: "" };
  };
}

function gitHubWith(
  runs: ReadonlyArray<object>,
  secrets: ReadonlyArray<string> = ["SITE_SECRET"],
): CommandRunner {
  return runnerWith({
    "gh api": JSON.stringify({ workflow_runs: runs }),
    "gh secret list": JSON.stringify(secrets.map((name) => ({ name, updatedAt: STORED_AT }))),
  });
}

describe("findPushProblem", () => {
  function problemWith(answers: Answers): string | null {
    const ready = {
      "git rev-parse --abbrev-ref": "master\n",
      "git diff": "docs/a.md\0src/b.ts\0",
    };
    return findPushProblem(runnerWith({ ...ready, ...answers }), ["docs/**"]);
  }

  it("finds nothing wrong with a merged master that starts a deploy", () => {
    expect(problemWith({})).toBeNull();
  });

  it("refuses when the push would fail or start no deploy", () => {
    expect(problemWith({ "git rev-parse --abbrev-ref": "phase\n" })).toContain("not checked out");
    expect(problemWith({ "git status": " M src/a.ts" })).toContain("not committed");
    expect(problemWith({ "git fetch": null })).toContain("could not read");
    expect(problemWith({ "git diff": null })).toContain("could not compare");
    expect(problemWith({ "git diff": "docs/a.md\0" })).toContain("would start a deploy");
    expect(problemWith({ "git diff": "" })).toContain("would start a deploy");
    expect(problemWith({ "git push --dry-run": null })).toContain("refuse the push");
  });
});

describe("startsDeploy", () => {
  it("follows the paths the Deploy workflow ignores", () => {
    const ignored = readDeployIgnoredPaths();
    expect(startsDeploy(["docs/plan/README.md", ".claude/settings.json"], ignored)).toBe(false);
    expect(startsDeploy(["docs/plan/README.md", "src/server/worker.ts"], ignored)).toBe(true);
    expect(startsDeploy(["kit-approved.json"], ignored)).toBe(true);
  });

  it("does not guess what an unknown pattern means", () => {
    expect(() => startsDeploy(["a.md"], ["**/*.md"])).toThrow("cannot read");
  });
});

describe("the Deploy workflow", () => {
  it("reopens the site only after a deploy that succeeded, also when its check was skipped", () => {
    const workflow: unknown = parse(readFileSync(".github/workflows/deploy.yml", "utf8"));
    expect(workflow).toMatchObject({
      jobs: {
        "reopen-the-site": {
          needs: "deploy",
          if: "!cancelled() && needs.deploy.result == 'success'",
        },
      },
    });
  });
});

describe("findGitHubProblem", () => {
  it("accepts a secret that GitHub tried after it was stored", () => {
    expect(findGitHubProblem(gitHubWith([SECRET_RUN]))).toBeNull();
  });

  it("refuses while GitHub's copy of the secret is missing, untried or wrong", () => {
    const old = { ...SECRET_RUN, run_started_at: "2026-01-01T00:00:00Z" };
    const failed = { ...SECRET_RUN, conclusion: "failure" };
    const running = { ...SECRET_RUN, status: "in_progress", conclusion: null };
    expect(findGitHubProblem(gitHubWith([SECRET_RUN], []))).toContain("no secret named");
    expect(findGitHubProblem(gitHubWith([]))).toContain("has not been tried");
    expect(findGitHubProblem(gitHubWith([old]))).toContain("has not been tried");
    expect(findGitHubProblem(gitHubWith([old, failed]))).toContain("did not open");
    expect(findGitHubProblem(gitHubWith([running]))).toContain("still trying");
  });

  it("refuses while a Deploy run is unfinished or GitHub gives no answer", () => {
    const deploy = {
      ...SECRET_RUN,
      path: ".github/workflows/deploy.yml",
      status: "queued",
      conclusion: null,
    };
    expect(findGitHubProblem(gitHubWith([SECRET_RUN, deploy]))).toContain("has not finished");
    expect(findGitHubProblem(runnerWith({ "gh api": null }))).toContain("did not say");
  });
});

describe("pushMaster", () => {
  const ARRIVED = { "git push": null, "git ls-remote": "abc\tmaster" };
  const NOT_THERE = { "git push": null, "git ls-remote": "old\tmaster" };
  const NO_ANSWER = { "git push": null, "git ls-remote": null };

  async function outcomeWith(atFirst: Answers, afterAPause: Answers = atFirst): Promise<string> {
    let answers = atFirst;
    return pushMaster(
      (command, parameters) =>
        runnerWith({ "git rev-parse": "abc\n", ...answers })(command, parameters),
      () => undefined,
      async () => {
        answers = afterAPause;
        return Promise.resolve();
      },
    );
  }

  it("asks GitHub what arrived when git push fails", async () => {
    expect(await outcomeWith({})).toBe("pushed");
    expect(await outcomeWith(ARRIVED)).toBe("pushed");
    expect(await outcomeWith(NOT_THERE)).toBe("not_pushed");
    expect(await outcomeWith(NO_ANSWER)).toBe("unknown");
  });

  it("notices a push that arrives a moment after git push failed", async () => {
    expect(await outcomeWith(NOT_THERE, ARRIVED)).toBe("pushed");
    expect(await outcomeWith(NO_ANSWER, ARRIVED)).toBe("pushed");
    expect(await outcomeWith(NOT_THERE, NO_ANSWER)).toBe("unknown");
  });
});

describe("askUntilAnswered", () => {
  it("tries again only when the site does not answer", async () => {
    const answers = ["unreachable", "unreachable", "wrong_secret"] as const;
    let asked = 0;
    const ask = askUntilAnswered(
      async () => {
        const error = answers[asked] ?? "unreachable";
        asked += 1;
        return Promise.resolve({ ok: false, error });
      },
      async () => Promise.resolve(),
    );
    expect(await ask(null)).toEqual({ ok: false, error: "wrong_secret" });
    expect(asked).toBe(3);
    expect(await ask(null)).toEqual({ ok: false, error: "unreachable" });
    expect(asked).toBe(8);
  });
});
