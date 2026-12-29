import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { findActingUnit } from "./findActingUnit";
import { findEntryRejection } from "./findEntryRejection";
import { gainFood } from "./gainFood";
import type { GameState } from "./GameState";
import { hexDistance } from "./hexDistance";
import { isEventSpotHex } from "./isEventSpotHex";
import type { MoveAction } from "./MoveAction";
import type { MoveAllowance } from "./MoveAllowance";
import { moveAllowanceOf } from "./moveAllowanceOf";
import { techEffectsOf } from "./techEffectsOf";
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
  if (allowance === undefined) {
    return "no_move_left";
  }
  const targetRejection = findEntryRejection(state, { tribe, from: move.from, to: move.to });
  if (targetRejection !== undefined) {
    return targetRejection;
  }
  return tribe.action < allowance.action ? "cannot_pay" : undefined;
}

const UNCOUNTED_FREE_ALLOWANCE: MoveAllowance = { action: 0, isFreeMove: false };

function isEasyGoingMove(state: GameState, tribe: Tribe, unit: Unit, move: MoveAction): boolean {
  return (
    unit.kind === "Human" &&
    !tribe.isEasyGoingMoveUsed &&
    state.hexes.some(
      (hex) =>
        (hex.at === move.from || hex.at === move.to) &&
        isEventSpotHex(state.events, "Easy going", hex),
    )
  );
}

function isSettlementMove(tribe: Tribe, move: MoveAction): boolean {
  return (
    tribe.settlements.some(
      (settlement) => settlement.at === move.from || settlement.at === move.to,
    ) && techEffectsOf(tribe).some((effect) => effect.kind === "free_settlement_moves")
  );
}

function allowanceOf(
  state: GameState,
  tribe: Tribe,
  unit: Unit,
  move: MoveAction,
): MoveAllowance | undefined {
  const ownAllowance = moveAllowanceOf(tribe, unit);
  if (ownAllowance === undefined) {
    return undefined;
  }
  const isFree = isEasyGoingMove(state, tribe, unit, move) || isSettlementMove(tribe, move);
  return isFree ? UNCOUNTED_FREE_ALLOWANCE : ownAllowance;
}

function movedTribe(
  tribe: Tribe,
  move: MoveAction,
  unit: Unit,
  allowance: MoveAllowance,
  isEasyGoing: boolean,
): Tribe {
  const movesTaken = isEasyGoing ? 0 : 1;
  return withTurnMove(
    {
      ...tribe,
      action: tribe.action - allowance.action,
      freeMovesUsed: allowance.isFreeMove ? tribe.freeMovesUsed + 1 : tribe.freeMovesUsed,
      isEasyGoingMoveUsed: tribe.isEasyGoingMoveUsed || isEasyGoing,
      units: tribe.units.map((candidate) =>
        candidate.at === move.from
          ? { ...candidate, at: move.to, movesUsed: candidate.movesUsed + movesTaken }
          : candidate,
      ),
    },
    { kind: unit.kind, from: move.from, to: move.to },
  );
}

function withHomeTerrainFood(state: GameState, tribe: Tribe, move: MoveAction, unit: Unit): Tribe {
  const land = state.hexes.find((hex) => hex.at === move.to)?.land;
  const isOntoHomeTerrain =
    unit.kind === "Human" && land !== undefined && land === tribe.homeTerrain;
  return isOntoHomeTerrain ? gainFood(tribe, TRADITION_EFFECTS.homeTerrainFood) : tribe;
}

export function moveUnit(state: GameState, move: MoveAction): Result<GameState, ReasonCode> {
  const acting = findActingUnit(state, move.by, move.from);
  if (!acting.ok) {
    return acting;
  }
  const { tribe, unit } = acting.value;
  const allowance = allowanceOf(state, tribe, unit, move);
  const isEasyGoing = allowance !== undefined && isEasyGoingMove(state, tribe, unit, move);
  const rejection = findMoveRejection(state, move, tribe, allowance);
  if (rejection !== undefined || allowance === undefined) {
    return { ok: false, error: rejection ?? "no_move_left" };
  }
  const tribes = state.tribes.map((candidate) =>
    candidate === tribe
      ? withHomeTerrainFood(
          state,
          movedTribe(candidate, move, unit, allowance, isEasyGoing),
          move,
          unit,
        )
      : candidate,
  );
  return { ok: true, value: { ...state, tribes } };
}
