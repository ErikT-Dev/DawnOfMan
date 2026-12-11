import type { InvariantResult } from "./InvariantResult.ts";
import type { InvariantStatus } from "./InvariantStatus.ts";

export function invariantProblems(
  statuses: ReadonlyArray<InvariantStatus>,
  results: ReadonlyArray<InvariantResult>,
): ReadonlyArray<string> {
  const unknown = results
    .filter(({ id }) => !statuses.some((status) => status.id === id))
    .map(({ id }) => `the project reported invariant ${id}, which is not in invariants.yaml`);
  const required = statuses
    .filter(({ isRequired, status }) => isRequired && status !== "holds")
    .map(({ id, status, problems }) =>
      status === "no check yet"
        ? `required invariant ${id} has no check yet`
        : `required invariant ${id} broken: ${problems.join("; ")}`,
    );
  return [...unknown, ...required];
}
