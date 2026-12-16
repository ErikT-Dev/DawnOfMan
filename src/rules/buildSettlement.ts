import type { HexKey } from "../shared/HexKey";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { Settlement } from "../shared/Settlement";
import type { SettlementLevel } from "../shared/SettlementLevel";
import { applyHealthAtZero } from "./applyHealthAtZero";
import { BUILD_COST } from "../shared/BUILD_COST";
import { changeTribe } from "./changeTribe";
import { eventGainsOf } from "./eventGainsOf";
import { findOwnUnit } from "./findOwnUnit";
import { gainAbilityGain } from "./gainAbilityGain";
import type { GameState } from "./GameState";
import { hexDistance } from "./hexDistance";
import { isUnlocked } from "./isUnlocked";
import { NEXT_SETTLEMENT_LEVEL } from "./NEXT_SETTLEMENT_LEVEL";
import { payHexCost } from "./payHexCost";
import { REBUILD_COST } from "../shared/REBUILD_COST";
import type { SettlementAction } from "./SettlementAction";
import { tapUnit } from "./tapUnit";
import type { Tribe } from "./Tribe";

function upgradedSettlementOf(tribe: Tribe, at: HexKey): Settlement | undefined {
  return tribe.settlements.find(
    (settlement) => settlement.at === at && NEXT_SETTLEMENT_LEVEL[settlement.level] !== null,
  );
}

function levelBuiltBy(tribe: Tribe, action: SettlementAction): SettlementLevel | null {
  switch (action.type) {
    case "build":
      return "settlement";
    case "upgrade": {
      const upgraded = upgradedSettlementOf(tribe, action.at);
      return upgraded === undefined ? null : NEXT_SETTLEMENT_LEVEL[upgraded.level];
    }
    case "rebuild":
      return action.level;
  }
}

function findLevelRejection(
  tribe: Tribe,
  action: SettlementAction,
  level: SettlementLevel | null,
): ReasonCode | undefined {
  if (action.type === "rebuild") {
    return tribe.lostSettlements.includes(action.level) ? undefined : "invalid_choice";
  }
  return level === null || isUnlocked(tribe, level) ? undefined : "not_unlocked";
}

function findBuilderRejection(state: GameState, action: SettlementAction): ReasonCode | undefined {
  const builders = [action.at, action.helper].map((at) => findOwnUnit(state, action.by, at));
  const missing = builders.find((found) => !found.ok || found.value.unit.kind !== "Human");
  if (missing !== undefined) {
    return missing.ok ? "no_such_unit" : missing.error;
  }
  if (builders.some((found) => found.ok && found.value.unit.isTapped)) {
    return "unit_tapped";
  }
  return hexDistance(action.at, action.helper) === 1 ? undefined : "not_neighbouring";
}

function isBlockedBySettlements(state: GameState, at: HexKey): boolean {
  return state.tribes.some((tribe) =>
    tribe.settlements.some(
      (settlement) =>
        settlement.at === at ||
        (settlement.level !== "settlement" && hexDistance(settlement.at, at) === 1),
    ),
  );
}

function findPlaceRejection(
  state: GameState,
  action: SettlementAction,
  level: SettlementLevel | null,
): ReasonCode | undefined {
  if (action.type === "upgrade") {
    return level === null ? "cannot_build_here" : undefined;
  }
  const hex = state.hexes.find((candidate) => candidate.at === action.at);
  if (hex?.forage !== "Food") {
    return "not_a_food_hex";
  }
  return hex.exhaustedBy !== null || isBlockedBySettlements(state, action.at)
    ? "cannot_build_here"
    : undefined;
}

function findBuildRejection(
  state: GameState,
  tribe: Tribe,
  action: SettlementAction,
  level: SettlementLevel | null,
): ReasonCode | undefined {
  const rejection =
    findLevelRejection(tribe, action, level) ??
    findBuilderRejection(state, action) ??
    findPlaceRejection(state, action, level);
  if (rejection !== undefined) {
    return rejection;
  }
  return tribe.settlements.some((settlement) => settlement.level === level)
    ? "piece_in_use"
    : undefined;
}

function withSettlement(tribe: Tribe, action: SettlementAction, level: SettlementLevel): Tribe {
  const settlements =
    action.type === "upgrade"
      ? tribe.settlements.map((settlement) =>
          settlement.at === action.at ? { ...settlement, level } : settlement,
        )
      : [...tribe.settlements, { level, at: action.at }];
  const built = {
    ...tribe,
    settlements,
    lostSettlements: tribe.lostSettlements.filter((lost) => lost !== level),
  };
  return tapUnit(tapUnit(built, action.at), action.helper);
}

function gainBuildBonuses(tribe: Tribe): Tribe {
  return eventGainsOf(tribe, "build").reduce((gained, gain) => {
    const withGain = gainAbilityGain(gained, gain, undefined);
    return withGain.ok ? withGain.value : gained;
  }, tribe);
}

function builtTribe(
  state: GameState,
  tribe: Tribe,
  action: SettlementAction,
): Result<Tribe, ReasonCode> {
  const level = levelBuiltBy(tribe, action);
  const rejection = findBuildRejection(state, tribe, action, level);
  if (rejection !== undefined || level === null) {
    return { ok: false, error: rejection ?? "cannot_build_here" };
  }
  const paid = payHexCost(tribe, action.type === "rebuild" ? REBUILD_COST : BUILD_COST);
  return paid.ok ? { ok: true, value: gainBuildBonuses(withSettlement(paid.value, action, level)) } : paid;
}

export function buildSettlement(
  state: GameState,
  action: SettlementAction,
): Result<GameState, ReasonCode> {
  const built = changeTribe(state, action.by, (tribe) => builtTribe(state, tribe, action));
  return built.ok ? { ok: true, value: applyHealthAtZero(built.value, action.by) } : built;
}
