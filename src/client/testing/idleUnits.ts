import { READY_UNITS } from "./READY_UNITS";
import type { ShownUnit } from "./ShownUnit";

export function idleUnits(...ids: ReadonlyArray<number>): ReadonlyArray<ShownUnit> {
  return READY_UNITS.map((unit) => (ids.includes(unit.id) ? { ...unit, canAct: false } : unit));
}
