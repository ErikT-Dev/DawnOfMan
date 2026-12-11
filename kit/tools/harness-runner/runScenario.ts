import type { BudgetMeasurement } from "./BudgetMeasurement.ts";
import { findMismatches } from "./findMismatches.ts";
import { missingFor } from "./missingFor.ts";
import type { Scenario } from "./Scenario.ts";
import type { ScenarioDriver } from "./ScenarioDriver.ts";
import type { ScenarioOutcome } from "./ScenarioOutcome.ts";

type Played = {
  readonly problems: ReadonlyArray<string>;
  readonly measurements: ReadonlyArray<BudgetMeasurement>;
};

async function play(scenario: Scenario, driver: ScenarioDriver): Promise<Played> {
  try {
    const session = await driver.startSession(scenario.given);
    for (const step of scenario.when) {
      await session.runStep(step);
    }
    const mismatches = await Promise.all(
      Object.entries(scenario.then).map(async ([field, expected]) =>
        findMismatches(expected, await session.readThen(field, expected), `then.${field}`),
      ),
    );
    return {
      problems: [...mismatches.flat(), ...(session.problems?.() ?? [])],
      measurements: session.measurements?.() ?? [],
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return { problems: [`the ${driver.name} driver stopped: ${message}`], measurements: [] };
  }
}

export async function runScenario(
  scenario: Scenario,
  drivers: ReadonlyArray<ScenarioDriver>,
): Promise<ScenarioOutcome> {
  const candidates = drivers.map((driver) => ({ driver, missing: missingFor(scenario, driver) }));
  const ready = candidates.find(({ missing }) => missing.length === 0);
  if (ready === undefined) {
    const fewest = [...candidates].sort((a, b) => a.missing.length - b.missing.length)[0];
    return {
      result: { status: "not_yet", missing: fewest?.missing ?? ["a driver"] },
      measurements: [],
    };
  }
  const { problems, measurements } = await play(scenario, ready.driver);
  return {
    result: problems.length === 0 ? { status: "passes" } : { status: "fails", problems },
    measurements,
  };
}
