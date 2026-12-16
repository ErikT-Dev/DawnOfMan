import { HOLDING_PLACES } from "./HOLDING_PLACES";
import type { TechEffect } from "./TechEffect";
import { techEffectsOf } from "./techEffectsOf";
import type { Tribe } from "./Tribe";

export function holdingPlacesOf(
  tribe: Pick<Tribe, "cards" | "complete">,
  effects: ReadonlyArray<TechEffect> = techEffectsOf(tribe),
): number {
  return effects.reduce(
    (places, effect) => (effect.kind === "holding_places" ? places + effect.amount : places),
    HOLDING_PLACES,
  );
}
