import type { UnitKind } from "../shared/UnitKind";
import { unitLimitExcesses } from "./unitLimitExcesses";

export function breaksUnitLimits(
  before: ReadonlyArray<UnitKind>,
  after: ReadonlyArray<UnitKind>,
): boolean {
  const excessesBefore = unitLimitExcesses(before);
  return unitLimitExcesses(after).some((excess, index) => excess > (excessesBefore[index] ?? 0));
}
