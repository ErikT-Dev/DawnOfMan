import type { ActionCheck } from "../shared/ActionCheck";
import type { HexKey } from "../shared/HexKey";
import type { ReasonCode } from "../shared/ReasonCode";
import { SETTLEMENT_LEVELS } from "../shared/SETTLEMENT_LEVELS";
import type { SettlementLevel } from "../shared/SettlementLevel";
import type { UnitActionCheck } from "../shared/UnitActionCheck";
import { buildSettlement } from "./buildSettlement";
import { checkOfAttempts } from "./checkOfAttempts";
import { findActingRejection } from "./findActingRejection";
import { findLevelRejection } from "./findLevelRejection";
import { findPieceRejection } from "./findPieceRejection";
import { findSettlementPlaceRejection } from "./findSettlementPlaceRejection";
import { firstRefusalOf } from "./firstRefusalOf";
import { isUnlocked } from "./isUnlocked";
import { levelBuiltBy } from "./levelBuiltBy";
import { ownNeighboursOf } from "./ownNeighboursOf";
import type { SettlementAction } from "./SettlementAction";
import { settlementCostOf } from "./settlementCostOf";
import type { Tribe } from "./Tribe";
import type { UnitInMatch } from "./UnitInMatch";

const UPGRADED_LEVELS = ["village", "city"] as const;

function findLockedRejection(
  tribe: Tribe,
  levels: ReadonlyArray<SettlementLevel>,
): ReasonCode | undefined {
  return levels.some((level) => isUnlocked(tribe, level)) ? undefined : "not_unlocked";
}

function settlementCheckOf(
  acting: UnitInMatch,
  actionWith: (helper: HexKey) => SettlementAction,
): ActionCheck {
  const { state, tribe, unit } = acting;
  const action = actionWith(unit.at);
  const level = levelBuiltBy(tribe, action);
  return (
    firstRefusalOf([
      findActingRejection(acting),
      level === null
        ? findLockedRejection(tribe, UPGRADED_LEVELS)
        : findLevelRejection(tribe, action, level),
      findPieceRejection(tribe, level),
      findSettlementPlaceRejection(state, action, level),
    ]) ??
    checkOfAttempts(
      tribe,
      ownNeighboursOf(tribe, unit.at).map((helper) => ({
        result: buildSettlement(state, actionWith(helper)),
        price: settlementCostOf(action),
      })),
    )
  );
}

function rebuildChecksOf(
  acting: UnitInMatch,
  turnRefusal: ActionCheck | undefined,
): ReadonlyArray<UnitActionCheck> {
  const { tribe, unit } = acting;
  const by = tribe.seat;
  if (tribe.lostSettlements.length === 0) {
    const nothingLost = turnRefusal ??
      firstRefusalOf([
        findActingRejection(acting),
        findLockedRejection(tribe, SETTLEMENT_LEVELS),
      ]) ?? { kind: "refused", reason: "no_target" };
    return [{ action: "rebuild", level: null, check: nothingLost }];
  }
  return tribe.lostSettlements.map((level) => ({
    action: "rebuild",
    level,
    check:
      turnRefusal ??
      settlementCheckOf(acting, (helper) => ({
        type: "rebuild",
        by,
        receivedAt: 0,
        at: unit.at,
        helper,
        level,
      })),
  }));
}

function buildingCheckOf(acting: UnitInMatch, type: "build" | "upgrade"): ActionCheck {
  const { tribe, unit } = acting;
  return settlementCheckOf(acting, (helper) => ({
    type,
    by: tribe.seat,
    receivedAt: 0,
    at: unit.at,
    helper,
  }));
}

export function settlementChecksOf(
  acting: UnitInMatch,
  turnRefusal: ActionCheck | undefined,
): ReadonlyArray<UnitActionCheck> {
  return [
    { action: "build", check: turnRefusal ?? buildingCheckOf(acting, "build") },
    { action: "upgrade", check: turnRefusal ?? buildingCheckOf(acting, "upgrade") },
    ...rebuildChecksOf(acting, turnRefusal),
  ];
}
