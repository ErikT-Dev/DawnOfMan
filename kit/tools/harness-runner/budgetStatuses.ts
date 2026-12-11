import type { BudgetEntry } from "./BudgetEntry.ts";
import type { BudgetMeasurement } from "./BudgetMeasurement.ts";
import type { BudgetStatus } from "./BudgetStatus.ts";
import type { HarnessSetup } from "./HarnessSetup.ts";

type BudgetInputs = {
  readonly entries: ReadonlyArray<BudgetEntry>;
  readonly required: ReadonlyArray<string>;
  readonly measurements: ReadonlyArray<BudgetMeasurement>;
  readonly setup: Pick<HarnessSetup, "budgetLimits" | "budgetsCheckedElsewhere">;
};

function highestOf(
  measurements: ReadonlyArray<BudgetMeasurement>,
  budget: string,
): number | undefined {
  const values = measurements.filter((entry) => entry.budget === budget).map(({ value }) => value);
  return values.length === 0 ? undefined : Math.max(...values);
}

function statusOf(
  measured: number | undefined,
  limit: number | undefined,
  isElsewhere: boolean,
): BudgetStatus["status"] {
  if (isElsewhere) {
    return "checked elsewhere";
  }
  if (measured === undefined || limit === undefined) {
    return "no check yet";
  }
  return measured > limit ? "over" : "met";
}

export function budgetStatuses(inputs: BudgetInputs): ReadonlyArray<BudgetStatus> {
  const { entries, required, measurements, setup } = inputs;
  return entries.map(({ id, name, limit }) => {
    const measured = highestOf(measurements, id);
    const isElsewhere = id in setup.budgetsCheckedElsewhere;
    return {
      id,
      name,
      limit,
      isRequired: required.includes(id),
      measured,
      measuredLimit: setup.budgetLimits[id],
      status: statusOf(measured, setup.budgetLimits[id], isElsewhere),
    };
  });
}
