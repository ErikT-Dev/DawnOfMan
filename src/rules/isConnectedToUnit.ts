import type { HexKey } from "../shared/HexKey";
import { hexDistance } from "./hexDistance";
import type { Tribe } from "./Tribe";

export function isConnectedToUnit(tribe: Tribe, at: HexKey): boolean {
  return tribe.units.some((unit) => hexDistance(unit.at, at) <= 1);
}
