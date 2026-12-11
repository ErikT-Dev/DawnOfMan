import type { RequiredNow } from "../harness-check/RequiredNow.ts";
import { buildScenarioRuns } from "./buildScenarioRuns.ts";
import type { HarnessSetup } from "./HarnessSetup.ts";
import { keepFastestMeasurements } from "./keepFastestMeasurements.ts";
import type { Scenario } from "./Scenario.ts";
import type { ScenarioRun } from "./ScenarioRun.ts";

export async function buildSteadyScenarioRuns(
  scenarios: ReadonlyArray<Scenario>,
  required: RequiredNow,
  setup: HarnessSetup,
): Promise<ReadonlyArray<ScenarioRun>> {
  const firstRound = await buildScenarioRuns(scenarios, required, setup.drivers);
  const steadyBudgets = setup.steadyBudgets ?? [];
  const rounds = steadyBudgets.length === 0 ? 1 : (setup.scenarioRounds ?? 3);
  const laterRounds: Array<ReadonlyArray<ScenarioRun>> = [];
  for (let round = 1; round < rounds; round += 1) {
    laterRounds.push(await buildScenarioRuns(scenarios, required, setup.drivers));
  }
  return keepFastestMeasurements(firstRound, laterRounds, steadyBudgets);
}
