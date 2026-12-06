import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { checkHarness } from "./checkHarness.ts";
import type { ProjectHarnessCheck } from "./ProjectHarnessCheck.ts";

const PROJECT_CHECKS_FILE = "tools/harness-check/PROJECT_HARNESS_CHECKS.ts";

async function loadProjectChecks(): Promise<ReadonlyArray<ProjectHarnessCheck>> {
  if (!existsSync(PROJECT_CHECKS_FILE)) {
    return [];
  }
  const loaded: unknown = await import(pathToFileURL(resolve(PROJECT_CHECKS_FILE)).href);
  const checks =
    typeof loaded === "object" && loaded !== null && "PROJECT_HARNESS_CHECKS" in loaded
      ? loaded.PROJECT_HARNESS_CHECKS
      : undefined;
  if (!Array.isArray(checks)) {
    throw new Error(`${PROJECT_CHECKS_FILE} must export PROJECT_HARNESS_CHECKS, a list of checks`);
  }
  return checks.filter(
    (check: unknown): check is ProjectHarnessCheck => typeof check === "function",
  );
}

process.exitCode = checkHarness(await loadProjectChecks());
