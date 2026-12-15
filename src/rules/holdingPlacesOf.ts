import { HOLDING_PLACES } from "./HOLDING_PLACES";
import { techEffectsInEffectOf } from "./techEffectsInEffectOf";
import type { Tribe } from "./Tribe";

const EXTRA_HOLDING_PLACE = "Can hold 1 discovery card more";

export function holdingPlacesOf(tribe: Pick<Tribe, "cards" | "complete">): number {
  return (
    HOLDING_PLACES +
    techEffectsInEffectOf(tribe).filter((effect) => effect === EXTRA_HOLDING_PLACE).length
  );
}
