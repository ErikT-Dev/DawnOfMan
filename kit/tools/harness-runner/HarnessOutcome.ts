import type { BudgetStatus } from "./BudgetStatus.ts";
import type { InvariantStatus } from "./InvariantStatus.ts";
import type { ScenarioRun } from "./ScenarioRun.ts";

export type HarnessOutcome = {
  readonly isPhaseEnd: boolean;
  readonly runs: ReadonlyArray<ScenarioRun>;
  readonly invariants: ReadonlyArray<InvariantStatus>;
  readonly budgets: ReadonlyArray<BudgetStatus>;
  readonly problems: ReadonlyArray<string>;
};
