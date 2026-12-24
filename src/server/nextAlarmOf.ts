import { clockViewOf } from "../rules/clockViewOf";
import type { GameState } from "../rules/GameState";

export function nextAlarmOf(state: GameState, now: number, whenOverdue: number): number | null {
  const deadline = clockViewOf(state)?.deadline ?? null;
  return deadline !== null && deadline <= now ? Math.max(deadline, whenOverdue) : deadline;
}
