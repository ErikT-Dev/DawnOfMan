import type { NamedTechEffect } from "./NamedTechEffect";
import { techReadingsOf } from "./techReadingsOf";
import type { Tribe } from "./Tribe";

export function namedTechEffectsOf(
  tribe: Pick<Tribe, "cards" | "complete">,
): ReadonlyArray<NamedTechEffect> {
  const readings = techReadingsOf(tribe);
  return readings.flatMap(({ beforeBrackets, firstEffects, laterEffects }, index) => {
    if (beforeBrackets === undefined) {
      return firstEffects;
    }
    const isSeen = readings
      .slice(0, index)
      .some((earlier) => earlier.beforeBrackets === beforeBrackets);
    return isSeen ? laterEffects : firstEffects;
  });
}
