import type { GameState } from "../../src/rules/GameState.ts";
import { secondsForThen } from "./secondsForThen.ts";

type ClockReading = { readonly now: number; readonly realMs: number };

export function turnClockForThen(
  { turnClock: { usedMs, runningSince }, turnFreeAgainMs }: GameState,
  expected: unknown,
  { now, realMs }: ClockReading,
): unknown {
  const runMs = runningSince === null ? 0 : Math.max(0, now - runningSince - turnFreeAgainMs);
  return secondsForThen(usedMs + runMs, expected, { from: 0, to: realMs });
}
