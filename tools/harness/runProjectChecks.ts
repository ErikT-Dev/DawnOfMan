import type { ProjectResults } from "../../kit/tools/harness-runner/ProjectResults.ts";
import { CHECK_MEASUREMENTS_FILE } from "../check/CHECK_MEASUREMENTS_FILE.ts";
import { readCheckMeasurements } from "./readCheckMeasurements.ts";

export function runProjectChecks(): Promise<ProjectResults> {
  return Promise.resolve({
    invariants: [],
    measurements: readCheckMeasurements(CHECK_MEASUREMENTS_FILE),
    problems: [],
    reportSections: [],
  });
}
