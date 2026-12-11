import type { BudgetStatus } from "./BudgetStatus.ts";

export function budgetProblems(statuses: ReadonlyArray<BudgetStatus>): ReadonlyArray<string> {
  return statuses
    .filter(
      ({ isRequired, status }) => isRequired && (status === "no check yet" || status === "over"),
    )
    .map(({ id, status, measured, measuredLimit }) =>
      status === "over"
        ? `required budget ${id} measured ${String(measured)}, over its limit of ${String(measuredLimit)}`
        : `required budget ${id} has no check yet`,
    );
}
