import { abilityOfTech } from "../../src/rules/abilityOfTech.ts";
import { forageEffectOf } from "../../src/rules/forageEffectOf.ts";
import type { GameAction } from "../../src/rules/GameAction.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import { hexForagedBy } from "../../src/rules/hexForagedBy.ts";
import { spiritGuidanceCostOf } from "../../src/rules/spiritGuidanceCostOf.ts";
import type { Tribe } from "../../src/rules/Tribe.ts";
import { BUILD_COST } from "../../src/shared/BUILD_COST.ts";
import type { HexEffect } from "../../src/shared/HexEffect.ts";
import type { HexKey } from "../../src/shared/HexKey.ts";
import { REBUILD_COST } from "../../src/shared/REBUILD_COST.ts";
import { SCOUT_COST } from "../../src/shared/SCOUT_COST.ts";
import type { PaidCost } from "./PaidCost.ts";

function costOfAbility(payer: Tribe, tech: string): HexEffect | undefined {
  const ability = abilityOfTech(payer, tech);
  return ability?.kind === "ability" ? ability.cost : undefined;
}

function costOfForaging(state: GameState, payer: Tribe, foragedAt: HexKey): HexEffect | undefined {
  const hex = state.hexes.find(({ at }) => at === foragedAt);
  return hex === undefined ? undefined : forageEffectOf(payer, hexForagedBy(payer, hex));
}

function costOf(state: GameState, payer: Tribe, action: GameAction): HexEffect | undefined {
  if (action.type === "start_scouting") {
    return SCOUT_COST;
  }
  if (action.type === "forage") {
    return costOfForaging(state, payer, action.at);
  }
  if (action.type === "receive_spirit_guidance") {
    return spiritGuidanceCostOf(action.number);
  }
  if (action.type === "use_ability") {
    return costOfAbility(payer, action.tech);
  }
  if (action.type === "build" || action.type === "upgrade") {
    return BUILD_COST;
  }
  return action.type === "rebuild" ? REBUILD_COST : undefined;
}

export function paidCostOf(before: GameState, action: GameAction): PaidCost | null {
  const payer = "by" in action ? before.tribes.find(({ seat }) => seat === action.by) : undefined;
  const cost = payer === undefined ? undefined : costOf(before, payer, action);
  if (payer === undefined || cost === undefined) {
    return null;
  }
  return {
    payer,
    healthPrice: Math.max(0, -(cost.Health ?? 0)),
    missingFood: Math.max(0, -(cost.Food ?? 0) - payer.food),
  };
}
