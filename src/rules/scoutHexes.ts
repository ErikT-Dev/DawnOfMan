import type { HexKey } from "../shared/HexKey";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { findActingUnit } from "./findActingUnit";
import { findEntryRejection } from "./findEntryRejection";
import { gainCraft } from "./gainCraft";
import { gainWhatFits } from "./gainWhatFits";
import type { GameState } from "./GameState";
import { hexDistance } from "./hexDistance";
import { hexNeighbours } from "./hexNeighbours";
import { MOVES_PER_TURN } from "./MOVES_PER_TURN";
import type { ScoutAction } from "./ScoutAction";
import { SCOUT_COST } from "./SCOUT_COST";
import { SCOUT_CRAFT } from "./SCOUT_CRAFT";
import { techEffectsOf } from "./techEffectsOf";
import type { Tribe } from "./Tribe";
import type { Unit } from "./Unit";

function isFaceDownAt(state: GameState, at: HexKey): boolean {
  return state.hexes.some((hex) => hex.at === at && !hex.isFaceUp);
}

const SCOUTED_HEXES_WITHOUT_TECHS = 2;

function scoutedHexCountOf(tribe: Tribe): number {
  return techEffectsOf(tribe).reduce(
    (count, effect) => (effect.kind === "scouting_hexes" ? count + effect.amount : count),
    SCOUTED_HEXES_WITHOUT_TECHS,
  );
}

function isNextToAny(at: HexKey, others: ReadonlyArray<HexKey>): boolean {
  return others.some((other) => hexDistance(at, other) === 1);
}

function laterHexRejection(
  state: GameState,
  at: HexKey,
  earlier: ReadonlyArray<HexKey>,
): ReasonCode | undefined {
  if (!isNextToAny(at, earlier)) {
    return "invalid_choice";
  }
  return isFaceDownAt(state, at) ? undefined : "not_face_down";
}

function findLaterRevealRejection(
  state: GameState,
  reveal: ReadonlyArray<HexKey>,
  hexCount: number,
): ReasonCode | undefined {
  if (reveal.length > hexCount || new Set(reveal).size < reveal.length) {
    return "invalid_choice";
  }
  const laterRejection = reveal.slice(1).reduce<ReasonCode | undefined>(
    (rejection, at, index) =>
      rejection ?? laterHexRejection(state, at, reveal.slice(0, index + 1)),
    undefined,
  );
  if (laterRejection !== undefined || reveal.length === hexCount) {
    return laterRejection;
  }
  const canTurnMore = reveal.some((turned) =>
    hexNeighbours(turned).some((at) => !reveal.includes(at) && isFaceDownAt(state, at)),
  );
  return canTurnMore ? "invalid_choice" : undefined;
}

function findRevealRejection(
  state: GameState,
  scout: ScoutAction,
  tribe: Tribe,
): ReasonCode | undefined {
  const [first] = scout.reveal;
  if (first === undefined) {
    return "invalid_choice";
  }
  if (hexDistance(scout.unit, first) !== 1) {
    return "not_neighbouring";
  }
  if (!isFaceDownAt(state, first)) {
    return "not_face_down";
  }
  return findLaterRevealRejection(state, scout.reveal, scoutedHexCountOf(tribe));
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
  const scoutingGains = techEffectsOf(tribe).flatMap((effect) =>
    effect.kind === "action_bonus" && effect.action === "Scouting" ? [effect.gain] : [],
  );
  const scouted = gainCraft(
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
  return gainWhatFits(scouted, scoutingGains);
}

export function scoutHexes(state: GameState, scout: ScoutAction): Result<GameState, ReasonCode> {
  const acting = findActingUnit(state, scout.by, scout.unit);
  if (!acting.ok) {
    return acting;
  }
  const { tribe, unit } = acting.value;
  const revealRejection = findRevealRejection(state, scout, tribe);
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
