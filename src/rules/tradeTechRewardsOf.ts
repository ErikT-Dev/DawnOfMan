import type { HexEffect } from "../shared/HexEffect";
import type { TechEffect } from "./TechEffect";
import { techEffectsOf } from "./techEffectsOf";
import type { Tribe } from "./Tribe";

export function tradeTechRewardsOf(
  tribe: Pick<Tribe, "cards" | "complete">,
  effects: ReadonlyArray<TechEffect> = techEffectsOf(tribe),
): ReadonlyArray<HexEffect> {
  return effects.flatMap((effect) =>
    effect.kind === "action_bonus" && effect.action === "Trade" ? [effect.gain] : [],
  );
}
