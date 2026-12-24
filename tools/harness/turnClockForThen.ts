import type { GameState } from "../../src/rules/GameState.ts";

const MS_PER_SECOND = 1000;

type ClockReading = { readonly now: number; readonly realMs: number };

export function turnClockForThen(
  { turnClock: { usedMs, runningSince } }: GameState,
  expected: unknown,
  { now, realMs }: ClockReading,
): unknown {
  const shownMs = usedMs + (runningSince === null ? 0 : now - runningSince);
  const lateMs = shownMs - Number(expected) * MS_PER_SECOND;
  return lateMs >= 0 && lateMs <= realMs ? expected : shownMs / MS_PER_SECOND;
}
