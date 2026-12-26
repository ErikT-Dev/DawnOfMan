import { techEffectsOf } from "./techEffectsOf";
import type { Tribe } from "./Tribe";

const SCOUTED_HEXES_WITHOUT_TECHS = 2;

export function scoutedHexCountOf(tribe: Tribe): number {
  return techEffectsOf(tribe).reduce(
    (count, effect) => (effect.kind === "scouting_hexes" ? count + effect.amount : count),
    SCOUTED_HEXES_WITHOUT_TECHS,
  );
}
