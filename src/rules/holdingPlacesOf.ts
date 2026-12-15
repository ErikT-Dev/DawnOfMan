import { HOLDING_PLACES } from "./HOLDING_PLACES";
import { techEffectsOf } from "./techEffectsOf";
import type { Tribe } from "./Tribe";

export function holdingPlacesOf(tribe: Pick<Tribe, "cards" | "complete">): number {
  return techEffectsOf(tribe).reduce(
    (places, effect) => (effect.kind === "holding_places" ? places + effect.amount : places),
    HOLDING_PLACES,
  );
}
