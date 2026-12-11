import type { BudgetMeasurement } from "./BudgetMeasurement.ts";
import type { ScenarioRun } from "./ScenarioRun.ts";

function steadyValuesOf(
  run: ScenarioRun | undefined,
  steadyBudgets: ReadonlyArray<string>,
): ReadonlyArray<number> {
  return (run?.measurements ?? [])
    .filter(({ budget }) => steadyBudgets.includes(budget))
    .map(({ value }) => value);
}

export function keepFastestMeasurements(
  firstRound: ReadonlyArray<ScenarioRun>,
  laterRounds: ReadonlyArray<ReadonlyArray<ScenarioRun>>,
  steadyBudgets: ReadonlyArray<string>,
): ReadonlyArray<ScenarioRun> {
  return firstRound.map((run, runIndex) => {
    const laterValues = laterRounds.map((round) => steadyValuesOf(round[runIndex], steadyBudgets));
    let steadyIndex = 0;
    const measurements = run.measurements.map((measurement): BudgetMeasurement => {
      if (!steadyBudgets.includes(measurement.budget)) {
        return measurement;
      }
      const index = steadyIndex;
      steadyIndex += 1;
      const sameSample = laterValues.map((values) => values[index] ?? measurement.value);
      return { budget: measurement.budget, value: Math.min(measurement.value, ...sameSample) };
    });
    return { ...run, measurements };
  });
}
