import type { ProjectResults } from "./ProjectResults.ts";
import type { ScenarioDriver } from "./ScenarioDriver.ts";

export type HarnessSetup = {
  readonly drivers: ReadonlyArray<ScenarioDriver>;
  readonly budgetLimits: Readonly<Record<string, number>>;
  readonly budgetsCheckedElsewhere: Readonly<Record<string, string>>;
  readonly steadyBudgets?: ReadonlyArray<string>;
  readonly scenarioRounds?: number;
  readonly runProjectChecks: (isPhaseEnd: boolean) => Promise<ProjectResults>;
};
