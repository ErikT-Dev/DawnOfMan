import type { AbilityEffect } from "./AbilityEffect";
import { namedTechEffectsOf } from "./namedTechEffectsOf";
import type { TechEffect } from "./TechEffect";
import type { Tribe } from "./Tribe";

function isAbility(effect: TechEffect): effect is AbilityEffect {
  return (
    effect.kind === "ability" ||
    effect.kind === "tap_ability" ||
    effect.kind === "settlement_birth_ability" ||
    effect.kind === "draw_card"
  );
}

export function abilityOfTech(
  tribe: Pick<Tribe, "cards" | "complete">,
  tech: string,
): AbilityEffect | undefined {
  const [ability] = namedTechEffectsOf(tribe).flatMap(({ tech: name, effect }) =>
    name === tech && isAbility(effect) ? [effect] : [],
  );
  return ability;
}
