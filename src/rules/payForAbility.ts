import type { HexEffect } from "../shared/HexEffect";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { AbilityEffect } from "./AbilityEffect";
import { gainAbilityGain } from "./gainAbilityGain";
import { payHexCost } from "./payHexCost";
import type { Tribe } from "./Tribe";
import type { UseAbilityAction } from "./UseAbilityAction";
import { withAbilityUsed } from "./withAbilityUsed";

function chosenGain(
  gains: ReadonlyArray<HexEffect>,
  choice: string | undefined,
): HexEffect | undefined {
  const [onlyGain, ...otherGains] = gains;
  if (otherGains.length === 0) {
    return onlyGain;
  }
  return gains.find((gain) => choice !== undefined && Object.keys(gain).includes(choice));
}

export function payForAbility(
  tribe: Tribe,
  ability: Extract<AbilityEffect, { readonly kind: "ability" }>,
  action: UseAbilityAction,
): Result<Tribe, ReasonCode> {
  const uses = tribe.abilitiesUsed.filter((tech) => tech === action.tech).length;
  if (uses >= ability.limit) {
    return { ok: false, error: "limit_reached" };
  }
  const gain = chosenGain(ability.gains, action.choice);
  const isMissingSettlement = ability.needsSettlement && tribe.settlements.length === 0;
  if (isMissingSettlement || gain === undefined) {
    return { ok: false, error: "invalid_choice" };
  }
  const paid = payHexCost(tribe, ability.cost);
  if (!paid.ok) {
    return paid;
  }
  const gained = gainAbilityGain(paid.value, gain, action.makeRoom);
  return gained.ok ? { ok: true, value: withAbilityUsed(gained.value, action.tech) } : gained;
}
