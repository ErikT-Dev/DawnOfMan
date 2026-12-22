import type { ProjectResults } from "../../kit/tools/harness-runner/ProjectResults.ts";
import { CHECK_MEASUREMENTS_FILE } from "../check/CHECK_MEASUREMENTS_FILE.ts";
import { MODELS_FOLDER } from "../check/MODELS_FOLDER.ts";
import { runSimulation } from "../simulator/runSimulation.ts";
import { measureGameAssets } from "./measureGameAssets.ts";
import { readCheckMeasurements } from "./readCheckMeasurements.ts";

export async function runProjectChecks(isPhaseEnd: boolean): Promise<ProjectResults> {
  const simulation = await runSimulation(isPhaseEnd);
  return {
    invariants: simulation.invariants,
    measurements: [
      ...readCheckMeasurements(CHECK_MEASUREMENTS_FILE),
      ...measureGameAssets(MODELS_FOLDER),
      ...simulation.measurements,
    ],
    problems: simulation.problems,
    reportSections: [simulation.reportSection],
  };
}
