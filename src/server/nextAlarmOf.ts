import { clockViewOf } from "../rules/clockViewOf";
import type { GameState } from "../rules/GameState";
import { earlierOf } from "./earlierOf";

type AlarmMoment = {
  readonly nextChangeAt: number | null;
  readonly now: number;
  readonly whenOverdue: number;
};

export function nextAlarmOf(
  state: GameState,
  { nextChangeAt, now, whenOverdue }: AlarmMoment,
): number | null {
  const next = earlierOf(clockViewOf(state)?.deadline ?? null, nextChangeAt);
  return next !== null && next <= now ? Math.max(next, whenOverdue) : next;
}
