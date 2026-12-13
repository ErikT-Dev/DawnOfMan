import { applyHealthAtZero } from "./applyHealthAtZero";
import { beginMorning } from "./beginMorning";
import { END_OF_TURN_STEPS } from "./END_OF_TURN_STEPS";
import type { EndOfTurnStep } from "./EndOfTurnStep";
import { FOOD_PER_UNIT } from "./FOOD_PER_UNIT";
import type { GameState } from "./GameState";
import { payFood } from "./payFood";
import { payUpkeep } from "./payUpkeep";
import type { Tribe } from "./Tribe";

function runEndOfTurnStep(tribe: Tribe, step: EndOfTurnStep): Tribe {
  switch (step) {
    case "city_and_past_tense":
      return tribe;
    case "upkeep":
      return payUpkeep(tribe);
    case "feeding":
      return payFood(tribe, tribe.units.length * FOOD_PER_UNIT);
    case "unspent_influence":
      return { ...tribe, unspentInfluence: tribe.influence };
  }
}

function passTurn(state: GameState): GameState {
  const index = state.tribes.findIndex((tribe) => tribe.seat === state.turn);
  const next = state.tribes[index + 1];
  const nextTribe = next ?? state.tribes[0];
  if (nextTribe === undefined) {
    throw new Error("a match has no tribes");
  }
  return beginMorning({
    ...state,
    round: next === undefined ? state.round + 1 : state.round,
    turn: nextTribe.seat,
  });
}

export function continueEndOfTurn(
  state: GameState,
  steps: ReadonlyArray<EndOfTurnStep>,
): GameState {
  const [step, ...stepsLeft] = steps;
  if (step === undefined) {
    return passTurn({ ...state, endOfTurnStepsLeft: null });
  }
  const tribes = state.tribes.map((tribe) =>
    tribe.seat === state.turn ? runEndOfTurnStep(tribe, step) : tribe,
  );
  const checked = applyHealthAtZero({ ...state, tribes }, state.turn);
  return checked.waitingChoice === null
    ? continueEndOfTurn(checked, stepsLeft)
    : { ...checked, endOfTurnStepsLeft: stepsLeft };
}

export function endTurn(state: GameState): GameState {
  return continueEndOfTurn(state, END_OF_TURN_STEPS);
}
