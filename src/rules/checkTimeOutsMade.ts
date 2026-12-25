import { clockViewOf } from "./clockViewOf";
import type { GameState } from "./GameState";

export function checkTimeOutsMade(state: GameState, at: number, change: string): void {
  const deadline = clockViewOf(state)?.deadline ?? null;
  if (deadline !== null && deadline < at) {
    throw new Error(`a match cannot ${change} before the time-outs that are due are made`);
  }
}
