import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { findActingUnit } from "./findActingUnit";
import { findEntryRejection } from "./findEntryRejection";
import { gainFood } from "./gainFood";
import type { GameState } from "./GameState";
import { hexDistance } from "./hexDistance";
import type { MoveAction } from "./MoveAction";
import type { MoveAllowance } from "./MoveAllowance";
import { moveAllowanceOf } from "./moveAllowanceOf";
import { TRADITION_EFFECTS } from "./TRADITION_EFFECTS";
import type { Tribe } from "./Tribe";
import type { Unit } from "./Unit";
import { withTurnMove } from "./withTurnMove";

function findMoveRejection(
  state: GameState,
  move: MoveAction,
  tribe: Tribe,
  allowance: MoveAllowance | undefined,
): ReasonCode | undefined {
  if (hexDistance(move.from, move.to) !== 1) {
    return "not_neighbouring";
  }
  const targetRejection = findEntryRejection(state, { tribe, from: move.from, to: move.to });
  if (targetRejection !== undefined) {
    return targetRejection;
  }
  if (allowance === undefined) {
    return "no_move_left";
  }
  return tribe.action < allowance.action ? "cannot_pay" : undefined;
}

function movedTribe(tribe: Tribe, move: MoveAction, unit: Unit, allowance: MoveAllowance): Tribe {
  return withTurnMove({
    ...tribe,
    action: tribe.action - allowance.action,
    freeMovesUsed: allowance.isFreeMove ? tribe.freeMovesUsed + 1 : tribe.freeMovesUsed,
    units: tribe.units.map((candidate) =>
      candidate.at === move.from
        ? { ...candidate, at: move.to, movesUsed: candidate.movesUsed + 1 }
        : candidate,
    ),
  }, { kind: unit.kind, from: move.from, to: move.to });
}

function withHomeTerrainFood(state: GameState, tribe: Tribe, move: MoveAction, unit: Unit): Tribe {
  const land = state.hexes.find((hex) => hex.at === move.to)?.land;
  const isOntoHomeTerrain = unit.kind === "Human" && land !== undefined && land === tribe.homeTerrain;
  return isOntoHomeTerrain ? gainFood(tribe, TRADITION_EFFECTS.homeTerrainFood) : tribe;
}

export function moveUnit(state: GameState, move: MoveAction): Result<GameState, ReasonCode> {
  const acting = findActingUnit(state, move.by, move.from);
  if (!acting.ok) {
    return acting;
  }
  const { tribe, unit } = acting.value;
  const allowance = moveAllowanceOf(tribe, unit);
  const rejection = findMoveRejection(state, move, tribe, allowance);
  if (rejection !== undefined || allowance === undefined) {
    return { ok: false, error: rejection ?? "no_move_left" };
  }
  const tribes = state.tribes.map((candidate) =>
    candidate === tribe
      ? withHomeTerrainFood(state, movedTribe(candidate, move, unit, allowance), move, unit)
      : candidate,
  );
  return { ok: true, value: { ...state, tribes } };
}
