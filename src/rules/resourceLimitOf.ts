import { techBonusOf } from "./techBonusOf";
import type { Tribe } from "./Tribe";

export function resourceLimitOf(tribe: Pick<Tribe, "resourceLimit" | "cards" | "complete">): number {
  return tribe.resourceLimit + techBonusOf(tribe, "resource_limit");
}
