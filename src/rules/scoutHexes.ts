import type { HexKey } from "../shared/HexKey";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { findActingUnit } from "./findActingUnit";
import { findEntryRejection } from "./findEntryRejection";
import { gainCraft } from "./gainCraft";
import type { GameState } from "./GameState";
import { hexDistance } from "./hexDistance";
import { hexNeighbours } from "./hexNeighbours";
import { MOVES_PER_TURN } from "./MOVES_PER_TURN";
import type { ScoutAction } from "./ScoutAction";
import { SCOUT_COST } from "./SCOUT_COST";
import { SCOUT_CRAFT } from "./SCOUT_CRAFT";
import type { Tribe } from "./Tribe";
import type { Unit } from "./Unit";

function isFaceDownAt(state: GameState, at: HexKey): boolean {
  return state.hexes.some((hex) => hex.at === at && !hex.isFaceUp);
}

function findRevealRejection(state: GameState, scout: ScoutAction): ReasonCode | undefined {
  const [first, second, ...rest] = scout.reveal;
  if (first === undefined) {
    return "invalid_choice";
  }
  if (hexDistance(scout.unit, first) !== 1) {
    return "not_neighbouring";
  }
  if (!isFaceDownAt(state, first)) {
    return "not_face_down";
  }
  if (second === undefined) {
    const canTurnSecond = hexNeighbours(first).some((at) => isFaceDownAt(state, at));
    return canTurnSecond ? "invalid_choice" : undefined;
  }
  if (rest.length > 0 || hexDistance(first, second) !== 1) {
    return "invalid_choice";
  }
  return isFaceDownAt(state, second) ? undefined : "not_face_down";
}

function findMoveToRejection(
  revealed: GameState,
  scout: ScoutAction,
  tribe: Tribe,
  moveTo: HexKey,
): ReasonCode | undefined {
  if (!scout.reveal.includes(moveTo)) {
    return "invalid_choice";
  }
  if (hexDistance(scout.unit, moveTo) !== 1) {
    return "not_neighbouring";
  }
  return findEntryRejection(revealed, { tribe, from: scout.unit, to: moveTo });
}

function canPay(tribe: Tribe): boolean {
  return (
    tribe.food >= SCOUT_COST.food &&
    tribe.action >= SCOUT_COST.action &&
    tribe.influence >= SCOUT_COST.influence
  );
}

function findScoutRejection(
  revealed: GameState,
  scout: ScoutAction,
  tribe: Tribe,
  unit: Unit,
): ReasonCode | undefined {
  const moveToRejection =
    scout.moveTo === undefined
      ? undefined
      : findMoveToRejection(revealed, scout, tribe, scout.moveTo);
  if (moveToRejection !== undefined) {
    return moveToRejection;
  }
  if (unit.movesUsed >= MOVES_PER_TURN[unit.kind]) {
    return "no_move_left";
  }
  return canPay(tribe) ? undefined : "cannot_pay";
}

function scoutingTribe(tribe: Tribe, scout: ScoutAction): Tribe {
  return gainCraft(
    {
      ...tribe,
      food: tribe.food - SCOUT_COST.food,
      action: tribe.action - SCOUT_COST.action,
      influence: tribe.influence - SCOUT_COST.influence,
      units: tribe.units.map((unit) =>
        unit.at === scout.unit
          ? { ...unit, at: scout.moveTo ?? unit.at, movesUsed: unit.movesUsed + 1 }
          : unit,
      ),
    },
    SCOUT_CRAFT,
  );
}

export function scoutHexes(state: GameState, scout: ScoutAction): Result<GameState, ReasonCode> {
  const acting = findActingUnit(state, scout.by, scout.unit);
  if (!acting.ok) {
    return acting;
  }
  const { tribe, unit } = acting.value;
  const revealRejection = findRevealRejection(state, scout);
  if (revealRejection !== undefined) {
    return { ok: false, error: revealRejection };
  }
  const revealed: GameState = {
    ...state,
    hexes: state.hexes.map((hex) =>
      scout.reveal.includes(hex.at) ? { ...hex, isFaceUp: true } : hex,
    ),
  };
  const rejection = findScoutRejection(revealed, scout, tribe, unit);
  if (rejection !== undefined) {
    return { ok: false, error: rejection };
  }
  const tribes = state.tribes.map((candidate) =>
    candidate === tribe ? scoutingTribe(candidate, scout) : candidate,
  );
  return { ok: true, value: { ...revealed, tribes } };
}
