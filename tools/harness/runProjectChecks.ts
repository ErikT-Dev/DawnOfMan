import type { ProjectResults } from "../../kit/tools/harness-runner/ProjectResults.ts";

export function runProjectChecks(): Promise<ProjectResults> {
  return Promise.resolve({ invariants: [], measurements: [], problems: [], reportSections: [] });
}
