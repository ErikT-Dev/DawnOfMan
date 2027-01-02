import type { GameState } from "./GameState";

export function hasTurnPassed(before: GameState, after: GameState): boolean {
  return after.winners === null && (after.turn !== before.turn || after.round !== before.round);
}
