import type { HexKey } from "../shared/HexKey";
import { hexDistance } from "./hexDistance";
import type { Tribe } from "./Tribe";

export function isConnectedToLeader(tribe: Tribe, at: HexKey): boolean {
  return tribe.units.some((unit) => unit.kind === "Leader" && hexDistance(unit.at, at) <= 1);
}
