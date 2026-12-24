import { clockViewOf } from "../rules/clockViewOf";
import type { GameState } from "../rules/GameState";
import { earlierOf } from "./earlierOf";

type AlarmMoment = {
  readonly closesAt: number | null;
  readonly now: number;
  readonly whenOverdue: number;
};

export function nextAlarmOf(
  state: GameState,
  { closesAt, now, whenOverdue }: AlarmMoment,
): number | null {
  const next = earlierOf(clockViewOf(state)?.deadline ?? null, closesAt);
  return next !== null && next <= now ? Math.max(next, whenOverdue) : next;
}
