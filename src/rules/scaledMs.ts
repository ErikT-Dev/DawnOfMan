import type { GameState } from "./GameState";

export function scaledMs(state: Pick<GameState, "clockScale">, durationMs: number): number {
  return Math.round(durationMs * state.clockScale);
}
