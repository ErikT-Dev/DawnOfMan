import type { MoveAllowance } from "./MoveAllowance";
import { MOVE_ACTION_COST } from "./MOVE_ACTION_COST";
import { MOVES_PER_TURN } from "./MOVES_PER_TURN";
import { techEffectsOf } from "./techEffectsOf";
import type { TechEffect } from "./TechEffect";
import type { Tribe } from "./Tribe";
import type { Unit } from "./Unit";

function secondMovePriceOf(
  tribe: Tribe,
  unit: Unit,
  effects: ReadonlyArray<TechEffect>,
): number | undefined {
  const prices = [
    ...effects.flatMap((effect) =>
      effect.kind === "second_move" && effect.unit === unit.kind ? [effect.action] : [],
    ),
  ].sort((first, second) => first - second);
  const secondMovesMade = tribe.units.filter(
    (other) => other.kind === unit.kind && other.movesUsed > MOVES_PER_TURN[unit.kind],
  ).length;
  return prices[secondMovesMade];
}

function movePriceOf(
  tribe: Tribe,
  unit: Unit,
  effects: ReadonlyArray<TechEffect>,
): number | undefined {
  if (unit.movesUsed < MOVES_PER_TURN[unit.kind]) {
    return MOVE_ACTION_COST;
  }
  return unit.movesUsed === MOVES_PER_TURN[unit.kind]
    ? secondMovePriceOf(tribe, unit, effects)
    : undefined;
}

export function moveAllowanceOf(tribe: Tribe, unit: Unit): MoveAllowance | undefined {
  const effects = techEffectsOf(tribe);
  const price = movePriceOf(tribe, unit, effects);
  if (price === undefined) {
    return undefined;
  }
  const isFreeLeaderMove =
    unit.kind === "Leader" &&
    unit.movesUsed === 1 &&
    effects.some((effect) => effect.kind === "free_leader_second_move");
  if (isFreeLeaderMove) {
    return { action: 0, isFreeMove: false };
  }
  const freeMoves = effects.reduce(
    (total, effect) => (effect.kind === "free_move" ? total + effect.amount : total),
    0,
  );
  return tribe.freeMovesUsed < freeMoves
    ? { action: 0, isFreeMove: true }
    : { action: price, isFreeMove: false };
}
