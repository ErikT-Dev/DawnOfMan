import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { parse } from "yaml";
import type { CommandRunner } from "./CommandRunner.ts";
import { findCheckProblem } from "./findCheckProblem.ts";
import { findPassedCheck } from "./findPassedCheck.ts";
import { PATHS_WITHOUT_CHECK } from "./PATHS_WITHOUT_CHECK.ts";
import { RELEASE_SETTINGS } from "./RELEASE_SETTINGS.ts";

let folder = "";

beforeEach(() => {
  folder = mkdtempSync(join(tmpdir(), "passed-check-"));
});

afterEach(() => {
  rmSync(folder, { recursive: true, force: true });
});

function git(...parameters: ReadonlyArray<string>): string {
  const identity = ["-c", "user.name=Test", "-c", "user.email=test@example.com"];
  return execFileSync("git", [...identity, ...parameters], {
    cwd: folder,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  }).trim();
}

function commitFile(path: string, content: string): string {
  const file = join(folder, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
  git("add", ".");
  git("commit", "--quiet", "--message", path);
  return git("rev-parse", "HEAD");
}

function gitHubThatPassed(commits: ReadonlyArray<string> | null): CommandRunner {
  return (command, parameters) => {
    if (command === "gh") {
      return { isDone: commits !== null, output: commits?.join("\n") ?? "", errors: "" };
    }
    const { status, stdout } = spawnSync("git", [...parameters], { cwd: folder, encoding: "utf8" });
    return { isDone: status === 0, output: stdout, errors: "" };
  };
}

function startBranchWithCheckedCode(): string {
  git("init", "--quiet", "--initial-branch=master");
  commitFile("src/a.ts", "old");
  git("checkout", "--quiet", "-b", "phase");
  return commitFile("src/a.ts", "new");
}

function mergeIntoMaster(): void {
  git("checkout", "--quiet", "master");
  git("merge", "--quiet", "--no-ff", "--message", "merge", "phase");
}

describe("findPassedCheck", () => {
  it("counts a merge as tested when only documents, the approval and pictures came after", () => {
    const checked = startBranchWithCheckedCode();
    commitFile("harness/screens/map/a.webp", "picture");
    commitFile("docs/plan/README.md", "text");
    commitFile("kit-approved.json", "{}");
    mergeIntoMaster();
    const gitHub = gitHubThatPassed([checked]);
    expect(findPassedCheck(gitHub)).toEqual({ kind: "found", commit: checked });
    expect(findCheckProblem(gitHub)).toBeNull();
  });

  it("does not count code that changed after the check, on the branch or on master", () => {
    const checked = startBranchWithCheckedCode();
    git("checkout", "--quiet", "master");
    commitFile("src/b.ts", "only on master");
    mergeIntoMaster();
    expect(findPassedCheck(gitHubThatPassed([checked]))).toEqual({ kind: "none" });
    const checkedMerge = git("rev-parse", "HEAD");
    expect(findPassedCheck(gitHubThatPassed([checkedMerge])).kind).toBe("found");
    commitFile("harness/screens.ts", "code beside the pictures");
    const gitHub = gitHubThatPassed([checked, checkedMerge]);
    expect(findPassedCheck(gitHub)).toEqual({ kind: "none" });
    expect(findCheckProblem(gitHub)).toContain("no Check run");
  });

  it("counts nothing as tested when GitHub gives no answer", () => {
    startBranchWithCheckedCode();
    expect(findPassedCheck(gitHubThatPassed(null))).toEqual({ kind: "no_answer" });
    expect(findCheckProblem(gitHubThatPassed(null))).toContain("did not say");
  });
});

describe("the workflows", () => {
  it.each(["check.yml", "site-secret.yml"])("%s skips the paths a release skips", (name) => {
    const workflow: unknown = parse(readFileSync(`.github/workflows/${name}`, "utf8"));
    expect(workflow).toMatchObject({ on: { push: { "paths-ignore": [...PATHS_WITHOUT_CHECK] } } });
  });

  it("Deploy looks for a passed check with the release's own tool, in enough history", () => {
    const workflow: unknown = parse(readFileSync(".github/workflows/deploy.yml", "utf8"));
    expect(workflow).toMatchObject({
      jobs: {
        tested: {
          steps: [
            { with: { "fetch-depth": RELEASE_SETTINGS.commitsSearchedForCheck + 10 } },
            { with: { "node-version": 24 } },
            { id: "find", run: "node tools/release/alreadyTestedTool.ts" },
          ],
        },
      },
    });
  });
});

function importsOf(file: string): ReadonlyArray<string> {
  const code = readFileSync(join("tools/release", file), "utf8");
  return [...code.matchAll(/from "([^"]+)"/g)].map(([, source]) => source ?? "");
}

describe("the Deploy workflow's tool", () => {
  const TOOL = "alreadyTestedTool.ts";

  it("needs no installed packages", () => {
    const files = [TOOL];
    for (const file of files) {
      const ownFiles = importsOf(file).filter((source) => !source.startsWith("node:"));
      expect(ownFiles.filter((source) => !/^\.\/\w+\.ts$/.test(source))).toEqual([]);
      files.push(
        ...ownFiles.map((source) => source.slice(2)).filter((own) => !files.includes(own)),
      );
    }
    expect(files).toContain("findPassedCheck.ts");
  });

  it("lets the check run when git and GitHub give no answer", () => {
    const outputFile = join(folder, "output.txt");
    execFileSync(process.execPath, [resolve("tools/release", TOOL)], {
      cwd: folder,
      env: { PATH: folder, GITHUB_OUTPUT: outputFile },
      stdio: "ignore",
    });
    expect(readFileSync(outputFile, "utf8")).toBe("already-tested=false\n");
  });
});
