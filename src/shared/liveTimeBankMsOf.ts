import type { ClockView } from "./ClockView";
import type { TribeView } from "./TribeView";

export function liveTimeBankMsOf(
  tribe: Pick<TribeView, "seat" | "timeBankMs">,
  clock: ClockView | null,
  now: number,
): number {
  if (clock === null || clock.seat !== tribe.seat) {
    return tribe.timeBankMs;
  }
  const bankUsedMs = Math.max(0, Math.min(now, clock.deadline) - clock.freeTimeEndsAt);
  return Math.max(0, tribe.timeBankMs - bankUsedMs);
}
