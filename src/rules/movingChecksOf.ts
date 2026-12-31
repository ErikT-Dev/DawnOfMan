import type { ActionCheck } from "../shared/ActionCheck";
import { SCOUT_COST } from "../shared/SCOUT_COST";
import type { UnitActionCheck } from "../shared/UnitActionCheck";
import { checkOfAttempts } from "./checkOfAttempts";
import { findActingRejection } from "./findActingRejection";
import { firstRefusalOf } from "./firstRefusalOf";
import { hexNeighbours } from "./hexNeighbours";
import { moveAllowanceOf } from "./moveAllowanceOf";
import { MOVES_PER_TURN } from "./MOVES_PER_TURN";
import { moveUnit } from "./moveUnit";
import { startScouting } from "./startScouting";
import type { UnitInMatch } from "./UnitInMatch";

function moveCheckOf(acting: UnitInMatch): ActionCheck {
  const { state, tribe, unit } = acting;
  const allowance = moveAllowanceOf(tribe, unit);
  return (
    firstRefusalOf([
      findActingRejection(acting),
      allowance === undefined ? "no_move_left" : undefined,
    ]) ??
    checkOfAttempts(
      tribe,
      hexNeighbours(unit.at).map((to) => ({
        result: moveUnit(state, { type: "move", by: tribe.seat, from: unit.at, to }),
        price: { Action: -(allowance?.action ?? 0) },
      })),
    )
  );
}

function scoutCheckOf(acting: UnitInMatch): ActionCheck {
  const { state, tribe, unit } = acting;
  return (
    firstRefusalOf([
      findActingRejection(acting),
      unit.movesUsed >= MOVES_PER_TURN[unit.kind] ? "no_move_left" : undefined,
    ]) ??
    checkOfAttempts(
      tribe,
      hexNeighbours(unit.at).map((at) => ({
        result: startScouting(state, {
          type: "start_scouting",
          by: tribe.seat,
          unit: unit.at,
          at,
        }),
        price: SCOUT_COST,
      })),
    )
  );
}

export function movingChecksOf(
  acting: UnitInMatch,
  turnRefusal: ActionCheck | undefined,
): ReadonlyArray<UnitActionCheck> {
  return [
    { action: "move", check: turnRefusal ?? moveCheckOf(acting) },
    { action: "scout", check: turnRefusal ?? scoutCheckOf(acting) },
  ];
}
