import { continueEndOfTurn } from "./continueEndOfTurn";
import { END_OF_TURN_STEPS } from "./END_OF_TURN_STEPS";
import type { GameState } from "./GameState";

export function endTurn(state: GameState): GameState {
  return continueEndOfTurn(state, END_OF_TURN_STEPS);
}
