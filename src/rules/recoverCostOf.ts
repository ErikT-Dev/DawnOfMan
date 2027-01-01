import type { HexEffect } from "../shared/HexEffect";
import { RECOVER_COST } from "./RECOVER_COST";
import { techEffectsOf } from "./techEffectsOf";
import type { Tribe } from "./Tribe";

export function recoverCostOf(tribe: Tribe): HexEffect {
  const isFree =
    tribe.traditions["Free recovery"] > 0 ||
    techEffectsOf(tribe).some((effect) => effect.kind === "free_recovery");
  return isFree ? { ...RECOVER_COST, Culture: 0 } : RECOVER_COST;
}
