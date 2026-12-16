import type { Tribe } from "./Tribe";
import { TRADITION_EFFECTS } from "./TRADITION_EFFECTS";

export function healthLimitOf(tribe: Pick<Tribe, "healthLimit" | "traditions">): number {
  return tribe.healthLimit + tribe.traditions["Healthier life"] * TRADITION_EFFECTS.healthLimit;
}
