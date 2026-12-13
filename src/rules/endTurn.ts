import { beginMorning } from "./beginMorning";
import type { GameState } from "./GameState";

export function endTurn(state: GameState): GameState {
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
