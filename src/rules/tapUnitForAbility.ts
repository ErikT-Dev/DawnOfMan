import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { AbilityEffect } from "./AbilityEffect";
import { gainAbilityGain } from "./gainAbilityGain";
import type { Tribe } from "./Tribe";
import type { UseAbilityAction } from "./UseAbilityAction";
import { withAbilityUsed } from "./withAbilityUsed";

export function tapUnitForAbility(
  tribe: Tribe,
  ability: Extract<AbilityEffect, { readonly kind: "tap_ability" }>,
  action: UseAbilityAction,
): Result<Tribe, ReasonCode> {
  const unit = tribe.units.find((candidate) => candidate.at === action.unit);
  if (unit === undefined) {
    return { ok: false, error: action.unit === undefined ? "invalid_choice" : "no_such_unit" };
  }
  if (unit.kind !== ability.unit) {
    return { ok: false, error: "invalid_choice" };
  }
  if (unit.isTapped) {
    return { ok: false, error: "unit_tapped" };
  }
  const tapped = {
    ...tribe,
    units: tribe.units.map((candidate) => (candidate === unit ? { ...unit, isTapped: true } : candidate)),
  };
  const gained = gainAbilityGain(tapped, ability.gain, action.makeRoom);
  return gained.ok ? { ok: true, value: withAbilityUsed(gained.value, action.tech) } : gained;
}
