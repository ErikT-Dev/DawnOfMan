import type { GameState } from "./GameState";

export function withNextQueuedChoice(state: GameState): GameState {
  const [nextChoice, ...laterChoices] = state.queuedChoices;
  return state.waitingChoice === null && nextChoice !== undefined
    ? { ...state, waitingChoice: nextChoice, queuedChoices: laterChoices }
    : state;
}
