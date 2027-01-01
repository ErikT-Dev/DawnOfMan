import { applyHealthAtZero } from "./applyHealthAtZero";
import type { EndOfTurnStep } from "./EndOfTurnStep";
import type { GameState } from "./GameState";
import { passTurn } from "./passTurn";
import { runEndOfTurnStep } from "./runEndOfTurnStep";
import { turnTribeOf } from "./turnTribeOf";
import { upkeepStepsOf } from "./upkeepStepsOf";

export function continueEndOfTurn(
  state: GameState,
  steps: ReadonlyArray<EndOfTurnStep>,
): GameState {
  const [step, ...stepsLeft] = steps;
  if (step === undefined) {
    return passTurn({ ...state, endOfTurnStepsLeft: null });
  }
  if (step === "upkeep") {
    return continueEndOfTurn(state, [...upkeepStepsOf(turnTribeOf(state)), ...stepsLeft]);
  }
  const tribes = state.tribes.map((tribe) =>
    tribe.seat === state.turn ? runEndOfTurnStep(tribe, step, state) : tribe,
  );
  const checked = applyHealthAtZero({ ...state, tribes }, state.turn);
  return checked.waitingChoice === null
    ? continueEndOfTurn(checked, stepsLeft)
    : { ...checked, endOfTurnStepsLeft: stepsLeft };
}
