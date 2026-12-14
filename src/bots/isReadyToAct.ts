import type { UnitView } from "../shared/UnitView";

export function isReadyToAct(unit: UnitView): boolean {
  return !unit.isTapped && !unit.isNew;
}
