import type { BudgetStatus } from "./BudgetStatus.ts";
import { reportRow } from "./reportRow.ts";

export function budgetTable(statuses: ReadonlyArray<BudgetStatus>): string {
  const rows = statuses.map(({ id, name, limit, isRequired, measured, status }) =>
    reportRow(
      [
        id,
        name,
        limit,
        measured === undefined ? "–" : String(measured),
        isRequired ? "yes" : "not yet",
      ],
      status,
    ),
  );
  return `<table><tr><th>Id</th><th>Budget</th><th>Limit</th><th>Measured</th><th>Required now</th><th>Status</th></tr>${rows.join("")}</table>`;
}
