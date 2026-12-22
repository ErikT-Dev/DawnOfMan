import type { ProjectResults } from "../../kit/tools/harness-runner/ProjectResults.ts";
import { CHECK_MEASUREMENTS_FILE } from "../check/CHECK_MEASUREMENTS_FILE.ts";
import { runSimulation } from "../simulator/runSimulation.ts";
import { readCheckMeasurements } from "./readCheckMeasurements.ts";

export async function runProjectChecks(isPhaseEnd: boolean): Promise<ProjectResults> {
  const simulation = await runSimulation(isPhaseEnd);
  return {
    invariants: simulation.invariants,
    measurements: [...readCheckMeasurements(CHECK_MEASUREMENTS_FILE), ...simulation.measurements],
    problems: simulation.problems,
    reportSections: [simulation.reportSection],
  };
}
