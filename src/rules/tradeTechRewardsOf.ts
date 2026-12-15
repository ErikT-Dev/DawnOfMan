import type { HexEffect } from "../shared/HexEffect";
import { techEffectsOf } from "./techEffectsOf";
import type { Tribe } from "./Tribe";

export function tradeTechRewardsOf(tribe: Pick<Tribe, "cards" | "complete">): ReadonlyArray<HexEffect> {
  return techEffectsOf(tribe).flatMap((effect) =>
    effect.kind === "action_bonus" && effect.action === "Trade" ? [effect.gain] : [],
  );
}
