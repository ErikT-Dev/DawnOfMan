import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { abilityOfTech } from "./abilityOfTech";
import { applyHealthAtZero } from "./applyHealthAtZero";
import { changeTribe } from "./changeTribe";
import { drawDiscoveryCard } from "./drawDiscoveryCard";
import type { GameState } from "./GameState";
import { payForAbility } from "./payForAbility";
import { tapUnitForAbility } from "./tapUnitForAbility";
import { turnSettlementHexIntoBirth } from "./turnSettlementHexIntoBirth";
import type { UseAbilityAction } from "./UseAbilityAction";

function abilityUsed(state: GameState, action: UseAbilityAction): Result<GameState, ReasonCode> {
  const tribe = state.tribes.find((candidate) => candidate.seat === action.by);
  const ability = tribe === undefined ? undefined : abilityOfTech(tribe, action.tech);
  const isAtMisplaced = action.at !== undefined && ability?.kind !== "settlement_birth_ability";
  if (ability === undefined || isAtMisplaced) {
    return { ok: false, error: "invalid_choice" };
  }
  switch (ability.kind) {
    case "ability":
      return changeTribe(state, action.by, (using) => payForAbility(using, ability, action));
    case "tap_ability":
      return changeTribe(state, action.by, (using) => tapUnitForAbility(using, ability, action));
    case "draw_card":
      return drawDiscoveryCard(state, ability, action);
    case "settlement_birth_ability":
      return changeTribe(state, action.by, (using) => turnSettlementHexIntoBirth(using, action));
  }
}

export function useAbility(
  state: GameState,
  action: UseAbilityAction,
): Result<GameState, ReasonCode> {
  const used = abilityUsed(state, action);
  return used.ok ? { ok: true, value: applyHealthAtZero(used.value, action.by) } : used;
}
