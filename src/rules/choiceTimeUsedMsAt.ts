import type { GameState } from "./GameState";

export function choiceTimeUsedMsAt(state: GameState, at: number): number {
  const { choiceClockStartedAt: startedAt, choiceClockUsedMs: usedMs } = state;
  return startedAt === null ? usedMs : usedMs + Math.max(0, at - startedAt);
}
