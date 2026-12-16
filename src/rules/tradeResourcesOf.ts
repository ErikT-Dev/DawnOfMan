import type { Resource } from "../shared/Resource";
import { RESOURCES } from "../shared/RESOURCES";
import type { TechEffect } from "./TechEffect";
import { techEffectsOf } from "./techEffectsOf";
import { tradeTechRewardsOf } from "./tradeTechRewardsOf";
import type { Tribe } from "./Tribe";

export function tradeResourcesOf(
  tribe: Pick<Tribe, "cards" | "complete">,
  effects: ReadonlyArray<TechEffect> = techEffectsOf(tribe),
): ReadonlyArray<Resource> {
  const rewards = tradeTechRewardsOf(tribe, effects);
  return RESOURCES.filter((resource) => rewards.some((reward) => (reward[resource] ?? 0) > 0));
}
