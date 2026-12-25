import { loadHarnessFiles } from "../../kit/tools/harness-check/loadHarnessFiles.ts";
import { missingFor } from "../../kit/tools/harness-runner/missingFor.ts";
import { readScenarios } from "../../kit/tools/harness-runner/readScenarios.ts";
import type { Scenario } from "../../kit/tools/harness-runner/Scenario.ts";
import { GAME_DRIVER } from "./GAME_DRIVER.ts";
import { SITE_DRIVER } from "./SITE_DRIVER.ts";

export function readSiteScenarios(): ReadonlyArray<Scenario> {
  return readScenarios(loadHarnessFiles().files.scenarioFiles).filter(
    (scenario) =>
      missingFor(scenario, GAME_DRIVER).length > 0 && missingFor(scenario, SITE_DRIVER).length === 0,
  );
}
