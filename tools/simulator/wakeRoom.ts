import { HIBERNATION_IDLE_MS } from "./HIBERNATION_IDLE_MS.ts";
import type { SimulationRun } from "./SimulationRun.ts";

export function wakeRoom(run: SimulationRun, at: number): void {
  const awakeSinceLastWake =
    run.lastWakeAt === null
      ? HIBERNATION_IDLE_MS
      : Math.min(HIBERNATION_IDLE_MS, at - run.lastWakeAt);
  run.timeTally = { ...run.timeTally, awakeMs: run.timeTally.awakeMs + awakeSinceLastWake };
  run.lastWakeAt = at;
}
