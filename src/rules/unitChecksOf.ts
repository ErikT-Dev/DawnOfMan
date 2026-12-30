import type { TileChoices } from "../shared/TileChoices";
import type { UnitActionCheck } from "../shared/UnitActionCheck";
import type { UnitChecks } from "../shared/UnitChecks";
import { canUnitTapForAbility } from "./canUnitTapForAbility";
import { canUnitTrade } from "./canUnitTrade";
import { findActingRejection } from "./findActingRejection";
import { findTurnRejection } from "./findTurnRejection";
import { hexDistance } from "./hexDistance";
import { unitActionChecksOf } from "./unitActionChecksOf";
import type { UnitInMatch } from "./UnitInMatch";

function canStillAct(
  acting: UnitInMatch,
  actions: ReadonlyArray<UnitActionCheck>,
  { exhaust, recover }: TileChoices,
): boolean {
  const { state, tribe, unit } = acting;
  if (
    findTurnRejection(state, tribe.seat) !== undefined ||
    findActingRejection(acting) !== undefined
  ) {
    return false;
  }
  return (
    actions.some(({ check }) => check.kind === "possible") ||
    [...exhaust, ...recover].some((at) => hexDistance(unit.at, at) <= 1) ||
    canUnitTapForAbility(acting) ||
    canUnitTrade(acting)
  );
}

export function unitChecksOf(acting: UnitInMatch, tileChoices: TileChoices): UnitChecks {
  const actions = unitActionChecksOf(acting);
  return {
    unit: acting.unit.at,
    canAct: canStillAct(acting, actions, tileChoices),
    actions,
  };
}
