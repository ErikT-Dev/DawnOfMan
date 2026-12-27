import { STEAL_CARD_COST } from "../shared/STEAL_CARD_COST";
import type { Tribe } from "./Tribe";

export function stealPriceOf({ unspentInfluence }: Pick<Tribe, "unspentInfluence">): number {
  return STEAL_CARD_COST.influence + unspentInfluence;
}
