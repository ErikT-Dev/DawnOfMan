import type { InvariantStatus } from "./InvariantStatus.ts";
import { reportRow } from "./reportRow.ts";

export function invariantTable(statuses: ReadonlyArray<InvariantStatus>): string {
  const rows = statuses.map(({ id, name, isRequired, status, problems }) =>
    reportRow([id, name, isRequired ? "yes" : "not yet", problems.join("; ")], status),
  );
  return `<table><tr><th>Id</th><th>Invariant</th><th>Required now</th><th>Details</th><th>Status</th></tr>${rows.join("")}</table>`;
}
