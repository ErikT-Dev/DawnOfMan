import { answerLoseUnit } from "../../src/rules/answerLoseUnit.ts";
import { EVENT_EFFECTS } from "../../src/rules/EVENT_EFFECTS.ts";
import { eventGainsOf } from "../../src/rules/eventGainsOf.ts";
import { foodLimitOf } from "../../src/rules/foodLimitOf.ts";
import type { GameAction } from "../../src/rules/GameAction.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import { HEALTH_AFTER_UNIT_LOSS } from "../../src/rules/HEALTH_AFTER_UNIT_LOSS.ts";
import { isEventSpotHex } from "../../src/rules/isEventSpotHex.ts";
import { seatTribeOf } from "../../src/rules/seatTribeOf.ts";
import type { Tribe } from "../../src/rules/Tribe.ts";
import { tribeViewOf } from "../../src/rules/tribeViewOf.ts";
import { UPKEEP_LEVEL_BOUNDS } from "../../src/shared/UPKEEP_LEVEL_BOUNDS.ts";
import type { EndOfTurnLoss } from "../../src/shared/EndOfTurnLoss.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";

const ID = "forecast-matches-the-end-of-turn";

function hasEndedTurn(before: GameState, action: GameAction): boolean {
  return (
    action.type === "end_turn" ||
    (action.type === "time_out" && action.by === before.turn && before.endOfTurnStepsLeft === null)
  );
}

function withUnitsChosen(state: GameState): GameState {
  const choice = state.waitingChoice;
  const unit =
    choice === null ? undefined : state.tribes.find(({ seat }) => seat === choice.by)?.units[0];
  if (state.endOfTurnStepsLeft === null || choice === null || unit === undefined) {
    return state;
  }
  const chosen = answerLoseUnit(state, { type: "lose_unit", by: choice.by, at: unit.at });
  if (!chosen.ok) {
    throw new Error(`the simulator's choice of a unit was refused: ${chosen.error}`);
  }
  return withUnitsChosen(chosen.value);
}

function easyGoingFoodOf(units: Tribe["units"], { hexes, events }: GameState): number {
  const isGained = units.some(({ at }) =>
    hexes.some((hex) => hex.at === at && isEventSpotHex(events, "Easy going", hex)),
  );
  return isGained ? EVENT_EFFECTS.easyGoingFood : 0;
}

function possibleLaterFood(
  before: GameState,
  { food }: EndOfTurnLoss,
  tribe: Tribe,
  after: Tribe,
): ReadonlyArray<number> {
  const starvedFood = eventGainsOf(tribe, "starved").reduce(
    (total, { Food: food = 0 }) => total + food,
    0,
  );
  return [tribe.units, after.units].flatMap((units) => {
    const easyGoingFood = easyGoingFoodOf(units, before);
    return food === tribe.food ? [easyGoingFood, easyGoingFood + starvedFood] : [easyGoingFood];
  });
}

function isFoodAsForecast(
  { food }: EndOfTurnLoss,
  tribe: Tribe,
  after: Tribe,
  laterFood: ReadonlyArray<number>,
): boolean {
  const foodLeft = tribe.food - food;
  return laterFood.some((gained) => {
    const expected = Math.min(foodLimitOf(after), foodLeft + gained);
    return food > 0 ? after.food === expected : after.food >= expected;
  });
}

function isHealthAsForecast({ health }: EndOfTurnLoss, tribe: Tribe, after: Tribe): boolean {
  if (health === tribe.health) {
    return after.health <= HEALTH_AFTER_UNIT_LOSS;
  }
  return health > 0 ? after.health === tribe.health - health : after.health >= tribe.health;
}

function forecastProblems(before: GameState, after: GameState): ReadonlyArray<string> {
  const tribe = seatTribeOf(before, before.turn);
  const loss = tribeViewOf(tribe, before).endOfTurnLoss;
  if (loss === null) {
    return ["has no forecast at the end of its turn"];
  }
  const ended = seatTribeOf(withUnitsChosen(after), before.turn);
  const isAsForecast =
    isFoodAsForecast(loss, tribe, ended, possibleLaterFood(before, loss, tribe, ended)) &&
    isHealthAsForecast(loss, tribe, ended) &&
    loss.willLoseUnit === ended.units.length < tribe.units.length;
  return isAsForecast
    ? []
    : [
        `was to lose ${JSON.stringify(loss)} of ${String(tribe.food)} Food, ` +
          `${String(tribe.health)} Health and ${String(tribe.units.length)} units, and has ` +
          `${String(ended.food)}, ${String(ended.health)} and ${String(ended.units.length)}`,
      ];
}

function levelProblems(state: GameState): ReadonlyArray<InvariantFinding> {
  return state.tribes.flatMap((tribe) => {
    const { upkeep, upkeepLevel } = tribeViewOf(tribe, state);
    const sum = upkeep.parts.reduce((total, { adds }) => total + adds, 0);
    const level = Math.min(UPKEEP_LEVEL_BOUNDS.highest, Math.max(UPKEEP_LEVEL_BOUNDS.lowest, sum));
    return sum === upkeep.partsAddUpTo && level === upkeepLevel
      ? []
      : [
          {
            id: ID,
            problem: `seat ${String(tribe.seat)}'s upkeep parts add up to ${String(sum)} at level ${String(upkeepLevel)}`,
          },
        ];
  });
}

export function findForecastProblems(
  before: GameState,
  after: GameState,
  action: GameAction,
): ReadonlyArray<InvariantFinding> {
  if (!hasEndedTurn(before, action)) {
    return [];
  }
  return [
    ...forecastProblems(before, after).map((problem) => ({
      id: ID,
      problem: `seat ${String(before.turn)} ${problem}`,
    })),
    ...levelProblems(before),
  ];
}
