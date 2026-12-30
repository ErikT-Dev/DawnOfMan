import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { SettlementLevel } from "../shared/SettlementLevel";
import { changeTribe } from "./changeTribe";
import { eventGainsOf } from "./eventGainsOf";
import { findLevelRejection } from "./findLevelRejection";
import { findOwnUnit } from "./findOwnUnit";
import { findPieceRejection } from "./findPieceRejection";
import { findSettlementPlaceRejection } from "./findSettlementPlaceRejection";
import { gainAbilityGain } from "./gainAbilityGain";
import type { GameState } from "./GameState";
import { hexDistance } from "./hexDistance";
import { levelBuiltBy } from "./levelBuiltBy";
import { payHexCost } from "./payHexCost";
import type { SettlementAction } from "./SettlementAction";
import { settlementCostOf } from "./settlementCostOf";
import { tapUnit } from "./tapUnit";
import type { Tribe } from "./Tribe";
import { withNewSettlement } from "./withNewSettlement";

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

function findBuildRejection(
  state: GameState,
  tribe: Tribe,
  action: SettlementAction,
  level: SettlementLevel | null,
): ReasonCode | undefined {
  return (
    findLevelRejection(tribe, action, level) ??
    findBuilderRejection(state, action) ??
    findSettlementPlaceRejection(state, action, level) ??
    findPieceRejection(tribe, level)
  );
}

function withSettlement(tribe: Tribe, action: SettlementAction, level: SettlementLevel): Tribe {
  const settled =
    action.type === "upgrade"
      ? {
          ...tribe,
          settlements: tribe.settlements.map((settlement) =>
            settlement.at === action.at ? { ...settlement, level } : settlement,
          ),
        }
      : withNewSettlement(tribe, { level, at: action.at });
  const built = {
    ...settled,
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
  const paid = payHexCost(tribe, settlementCostOf(action));
  return paid.ok ? { ok: true, value: gainBuildBonuses(withSettlement(paid.value, action, level)) } : paid;
}

export function buildSettlement(
  state: GameState,
  action: SettlementAction,
): Result<GameState, ReasonCode> {
  return changeTribe(state, action.by, (tribe) => builtTribe(state, tribe, action));
}
