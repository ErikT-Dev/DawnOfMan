import type { HexKey } from "../shared/HexKey";
import type { Tribe } from "./Tribe";

const INFLUENCE_COUNT_PER_STRENGTH = 2;

export function settlementStrengthBonusOf(tribe: Pick<Tribe, "settlements" | "influenceCount">, at: HexKey): number {
  return tribe.settlements.some((settlement) => settlement.at === at)
    ? Math.floor(tribe.influenceCount / INFLUENCE_COUNT_PER_STRENGTH)
    : 0;
}
