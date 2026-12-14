import type { TribeView } from "../shared/TribeView";
import type { UnitView } from "../shared/UnitView";
import { isReadyToAct } from "./isReadyToAct";

export function movableUnits(tribe: TribeView): ReadonlyArray<UnitView> {
  if (tribe.action < 1) {
    return [];
  }
  return tribe.units.filter((unit) => isReadyToAct(unit) && unit.movesUsed === 0);
}
