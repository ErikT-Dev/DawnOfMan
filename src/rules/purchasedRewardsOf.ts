import { namedTechEffectsOf } from "./namedTechEffectsOf";
import type { PurchaseReward } from "./PurchaseReward";
import type { Tribe } from "./Tribe";

export function purchasedRewardsOf(
  tribe: Pick<Tribe, "cards" | "complete" | "purchases">,
): ReadonlyArray<PurchaseReward> {
  return namedTechEffectsOf(tribe).flatMap(({ tech, effect }) =>
    effect.kind === "purchase" && tribe.purchases.includes(tech) ? [effect.reward] : [],
  );
}
