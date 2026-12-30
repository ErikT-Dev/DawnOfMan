import type { HexEffect } from "../shared/HexEffect";
import type { Tribe } from "./Tribe";

export function createCostOf({ units }: Pick<Tribe, "units">): HexEffect {
  return { Birth: -units.length };
}
