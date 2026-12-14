import type { HexKey } from "../shared/HexKey";
import type { Tribe } from "./Tribe";

export function tapUnit(tribe: Tribe, at: HexKey): Tribe {
  return {
    ...tribe,
    units: tribe.units.map((unit) => (unit.at === at ? { ...unit, isTapped: true } : unit)),
  };
}
