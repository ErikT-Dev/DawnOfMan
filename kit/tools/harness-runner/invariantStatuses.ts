import type { IdentifiedEntry } from "../harness-check/IdentifiedEntry.ts";
import type { InvariantResult } from "./InvariantResult.ts";
import type { InvariantStatus } from "./InvariantStatus.ts";

export function invariantStatuses(
  entries: ReadonlyArray<IdentifiedEntry>,
  required: ReadonlyArray<string>,
  results: ReadonlyArray<InvariantResult>,
): ReadonlyArray<InvariantStatus> {
  return entries.map(({ id, name }) => {
    const result = results.find((candidate) => candidate.id === id);
    const isRequired = required.includes(id);
    if (result === undefined) {
      return { id, name, isRequired, status: "no check yet", problems: [] };
    }
    return {
      id,
      name,
      isRequired,
      status: result.problems.length === 0 ? "holds" : "broken",
      problems: result.problems,
    };
  });
}
