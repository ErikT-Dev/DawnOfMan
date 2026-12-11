import type { RequiredNow } from "../harness-check/RequiredNow.ts";
import { runScenario } from "./runScenario.ts";
import type { Scenario } from "./Scenario.ts";
import type { ScenarioDriver } from "./ScenarioDriver.ts";
import type { ScenarioRun } from "./ScenarioRun.ts";

export async function buildScenarioRuns(
  scenarios: ReadonlyArray<Scenario>,
  required: RequiredNow,
  drivers: ReadonlyArray<ScenarioDriver>,
): Promise<ReadonlyArray<ScenarioRun>> {
  const runs: ScenarioRun[] = [];
  for (const scenario of scenarios) {
    runs.push({
      scenario,
      ...(await runScenario(scenario, drivers)),
      isRequired: required.scenarios.some(
        ({ file, name }) => file === scenario.file && name === scenario.name,
      ),
    });
  }
  return runs;
}
