import { dirname } from "node:path";
import { HARNESS_PATHS } from "../../kit/tools/harness-check/HARNESS_PATHS.ts";
import type { ProjectResults } from "../../kit/tools/harness-runner/ProjectResults.ts";
import { CHECK_MEASUREMENTS_FILE } from "../check/CHECK_MEASUREMENTS_FILE.ts";
import { MODELS_FOLDER } from "../check/MODELS_FOLDER.ts";
import { measureSimulation } from "../simulator/measureSimulation.ts";
import type { PlayedSimulation } from "../simulator/PlayedSimulation.ts";
import { MAP_PAINTINGS_FOLDER } from "./MAP_PAINTINGS_FOLDER.ts";
import { measureGameAssets } from "./measureGameAssets.ts";
import { MATCH_PICTURES } from "./MATCH_PICTURES.ts";
import { measureMatchPictures } from "./measureMatchPictures.ts";
import { HOME_PICTURES } from "./HOME_PICTURES.ts";
import { measureHomePictures } from "./measureHomePictures.ts";
import { measureTechPictures } from "./measureTechPictures.ts";
import { TECH_PICTURES_FOLDER } from "../tech-pictures/TECH_PICTURES_FOLDER.ts";
import { picturesSection } from "./picturesSection.ts";
import { readCheckMeasurements } from "./readCheckMeasurements.ts";
import { SCREENS_FOLDER } from "./SCREENS_FOLDER.ts";

export async function runProjectChecks(
  played: Promise<PlayedSimulation>,
  isPhaseEnd: boolean,
): Promise<ProjectResults> {
  const simulation = measureSimulation(await played, isPhaseEnd);
  return {
    invariants: simulation.invariants,
    measurements: [
      ...readCheckMeasurements(CHECK_MEASUREMENTS_FILE),
      ...measureGameAssets([MODELS_FOLDER, MAP_PAINTINGS_FOLDER]),
      measureMatchPictures(MATCH_PICTURES),
      measureHomePictures(HOME_PICTURES),
      ...measureTechPictures(TECH_PICTURES_FOLDER),
      ...simulation.measurements,
    ],
    problems: simulation.problems,
    reportSections: [
      simulation.reportSection,
      picturesSection(SCREENS_FOLDER, dirname(HARNESS_PATHS.report)),
    ],
  };
}
