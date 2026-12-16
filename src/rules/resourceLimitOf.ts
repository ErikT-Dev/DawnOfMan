import { techBonusOf } from "./techBonusOf";
import { TRADITION_EFFECTS } from "./TRADITION_EFFECTS";
import type { Tribe } from "./Tribe";

export function resourceLimitOf(
  tribe: Pick<Tribe, "resourceLimit" | "cards" | "complete" | "traditions">,
): number {
  return (
    tribe.resourceLimit +
    techBonusOf(tribe, "resource_limit") +
    tribe.traditions["More resources"] * TRADITION_EFFECTS.resourceLimit
  );
}
