import { cardEffectsOf } from "./cardEffectsOf";
import type { NamedTechEffect } from "./NamedTechEffect";
import type { Tribe } from "./Tribe";

export function namedTechEffectsOf(
  tribe: Pick<Tribe, "cards" | "complete">,
): ReadonlyArray<NamedTechEffect> {
  return cardEffectsOf(tribe).flatMap(({ named }) => named);
}
