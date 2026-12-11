import type { RequiredList } from "./RequiredList.ts";
import type { RequiredNow } from "./RequiredNow.ts";

type Requirement = {
  readonly statuses: ReadonlyMap<string, string>;
  readonly isPhaseEnd: boolean;
};

const STARTED = ["in progress", "ready to deploy", "waiting for the owner"];

function isRequiredNow(phase: string | undefined, requirement: Requirement): boolean {
  if (phase === undefined) {
    return true;
  }
  const status = requirement.statuses.get(phase);
  if (status === undefined || status === "done") {
    return true;
  }
  return requirement.isPhaseEnd && STARTED.includes(status);
}

export function selectRequiredNow(
  list: RequiredList,
  statuses: ReadonlyMap<string, string>,
  isPhaseEnd: boolean,
): RequiredNow {
  const requirement = { statuses, isPhaseEnd };
  return {
    scenarios: list.scenarios
      .filter(({ phase }) => isRequiredNow(phase, requirement))
      .map(({ file, name }) => ({ file, name })),
    invariants: list.invariants
      .filter(({ phase }) => isRequiredNow(phase, requirement))
      .map(({ id }) => id),
    budgets: list.budgets
      .filter(({ phase }) => isRequiredNow(phase, requirement))
      .map(({ id }) => id),
  };
}
