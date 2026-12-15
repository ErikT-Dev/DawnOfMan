import { ATTACK_EXPERIENCE } from "./ATTACK_EXPERIENCE";
import { gainAbilityGain } from "./gainAbilityGain";
import { gainExperience } from "./gainExperience";
import { techEffectsOf } from "./techEffectsOf";
import type { Tribe } from "./Tribe";

export function gainAttackBonuses(tribe: Tribe): Tribe {
  const effects = techEffectsOf(tribe);
  const extraExperience = effects.reduce(
    (total, effect) =>
      effect.kind === "attack_experience" && !effect.isNearHomeTerrain ? total + effect.amount : total,
    0,
  );
  return effects.reduce((gained, effect) => {
    if (effect.kind !== "action_bonus" || effect.action !== "Attack") {
      return gained;
    }
    const withGain = gainAbilityGain(gained, effect.gain, undefined);
    return withGain.ok ? withGain.value : gained;
  }, gainExperience(tribe, ATTACK_EXPERIENCE + extraExperience));
}
