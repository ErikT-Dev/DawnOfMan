import type { CardEffects } from "./CardEffects";
import type { NamedTechEffect } from "./NamedTechEffect";

export function cardEffectsNaming(named: ReadonlyArray<NamedTechEffect>): CardEffects {
  return { named, effects: named.map(({ effect }) => effect) };
}
