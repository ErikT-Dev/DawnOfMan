import type { HexKey } from "../shared/HexKey";
import type { Tribe } from "./Tribe";

export function tribeWithUnitMoved(tribe: Tribe, from: HexKey, to: HexKey): Tribe {
  return {
    ...tribe,
    units: tribe.units.map((unit) => (unit.at === from ? { ...unit, at: to } : unit)),
  };
}
