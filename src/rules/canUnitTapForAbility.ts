import type { ActingUnit } from "./ActingUnit";
import { namedTechEffectsOf } from "./namedTechEffectsOf";
import { tapUnitForAbility } from "./tapUnitForAbility";

export function canUnitTapForAbility({ tribe, unit }: ActingUnit): boolean {
  return namedTechEffectsOf(tribe).some(
    ({ tech, effect }) =>
      effect.kind === "tap_ability" &&
      tapUnitForAbility(tribe, effect, {
        type: "use_ability",
        by: tribe.seat,
        tech,
        unit: unit.at,
      }).ok,
  );
}
