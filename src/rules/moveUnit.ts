import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { GameState } from "./GameState";
import { hexDistance } from "./hexDistance";
import { LANDS_NO_UNIT_ENTERS } from "./LANDS_NO_UNIT_ENTERS";
import { MOVE_ACTION_COST } from "./MOVE_ACTION_COST";
import type { MoveAction } from "./MoveAction";
import { MOVES_PER_TURN } from "./MOVES_PER_TURN";
import type { Tribe } from "./Tribe";
import type { Unit } from "./Unit";

function findTargetRejection(state: GameState, move: MoveAction): ReasonCode | undefined {
  const target = state.hexes.find((hex) => hex.at === move.to);
  if (target === undefined) {
    return "cannot_enter";
  }
  if (!target.isFaceUp) {
    return "hex_face_down";
  }
  if (LANDS_NO_UNIT_ENTERS.includes(target.land)) {
    return "cannot_enter";
  }
  const isOccupied = state.tribes.some((tribe) => tribe.units.some((unit) => unit.at === move.to));
  return isOccupied ? "hex_occupied" : undefined;
}

function findMoveRejection(
  state: GameState,
  move: MoveAction,
  tribe: Tribe,
  unit: Unit,
): ReasonCode | undefined {
  if (hexDistance(move.from, move.to) !== 1) {
    return "not_neighbouring";
  }
  const targetRejection = findTargetRejection(state, move);
  if (targetRejection !== undefined) {
    return targetRejection;
  }
  if (unit.movesUsed >= MOVES_PER_TURN[unit.kind]) {
    return "no_move_left";
  }
  return tribe.action < MOVE_ACTION_COST ? "cannot_pay" : undefined;
}

function movedTribe(tribe: Tribe, move: MoveAction): Tribe {
  return {
    ...tribe,
    action: tribe.action - MOVE_ACTION_COST,
    units: tribe.units.map((unit) =>
      unit.at === move.from ? { ...unit, at: move.to, movesUsed: unit.movesUsed + 1 } : unit,
    ),
  };
}

export function moveUnit(state: GameState, move: MoveAction): Result<GameState, ReasonCode> {
  const tribe = state.tribes.find((candidate) => candidate.seat === move.by);
  const unit = tribe?.units.find((candidate) => candidate.at === move.from);
  if (tribe === undefined || unit === undefined) {
    return { ok: false, error: "no_such_unit" };
  }
  const rejection = findMoveRejection(state, move, tribe, unit);
  if (rejection !== undefined) {
    return { ok: false, error: rejection };
  }
  const tribes = state.tribes.map((candidate) =>
    candidate === tribe ? movedTribe(candidate, move) : candidate,
  );
  return { ok: true, value: { ...state, tribes } };
}
