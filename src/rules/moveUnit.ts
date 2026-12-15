import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { findActingUnit } from "./findActingUnit";
import { findEntryRejection } from "./findEntryRejection";
import type { GameState } from "./GameState";
import { hexDistance } from "./hexDistance";
import { MOVE_ACTION_COST } from "./MOVE_ACTION_COST";
import type { MoveAction } from "./MoveAction";
import { MOVES_PER_TURN } from "./MOVES_PER_TURN";
import type { Tribe } from "./Tribe";
import type { Unit } from "./Unit";
import { withTurnMove } from "./withTurnMove";

function findMoveRejection(
  state: GameState,
  move: MoveAction,
  tribe: Tribe,
  unit: Unit,
): ReasonCode | undefined {
  if (hexDistance(move.from, move.to) !== 1) {
    return "not_neighbouring";
  }
  const targetRejection = findEntryRejection(state, { tribe, from: move.from, to: move.to });
  if (targetRejection !== undefined) {
    return targetRejection;
  }
  if (unit.movesUsed >= MOVES_PER_TURN[unit.kind]) {
    return "no_move_left";
  }
  return tribe.action < MOVE_ACTION_COST ? "cannot_pay" : undefined;
}

function movedTribe(tribe: Tribe, move: MoveAction, unit: Unit): Tribe {
  return withTurnMove({
    ...tribe,
    action: tribe.action - MOVE_ACTION_COST,
    units: tribe.units.map((candidate) =>
      candidate.at === move.from
        ? { ...candidate, at: move.to, movesUsed: candidate.movesUsed + 1 }
        : candidate,
    ),
  }, { kind: unit.kind, from: move.from, to: move.to });
}

export function moveUnit(state: GameState, move: MoveAction): Result<GameState, ReasonCode> {
  const acting = findActingUnit(state, move.by, move.from);
  if (!acting.ok) {
    return acting;
  }
  const { tribe, unit } = acting.value;
  const rejection = findMoveRejection(state, move, tribe, unit);
  if (rejection !== undefined) {
    return { ok: false, error: rejection };
  }
  const tribes = state.tribes.map((candidate) =>
    candidate === tribe ? movedTribe(candidate, move, unit) : candidate,
  );
  return { ok: true, value: { ...state, tribes } };
}
