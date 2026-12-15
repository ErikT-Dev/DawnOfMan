import type { Resource } from "../shared/Resource";
import { RESOURCES } from "../shared/RESOURCES";
import { tradeTechRewardsOf } from "./tradeTechRewardsOf";
import type { Tribe } from "./Tribe";

export function tradeResourcesOf(tribe: Pick<Tribe, "cards" | "complete">): ReadonlyArray<Resource> {
  const rewards = tradeTechRewardsOf(tribe);
  return RESOURCES.filter((resource) => rewards.some((reward) => (reward[resource] ?? 0) > 0));
}
