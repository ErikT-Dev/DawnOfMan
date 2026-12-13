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

export function endTurn(state: GameState): GameState {
  const tribes = state.tribes.map((tribe) =>
    tribe.seat === state.turn ? END_OF_TURN_STEPS.reduce(runEndOfTurnStep, tribe) : tribe,
  );
  return passTurn({ ...state, tribes });
}
