import type { SimulationRun } from "./SimulationRun.ts";

export function setSimulatedAlarm(run: SimulationRun, at: number | null): void {
  if (at === run.alarmAt) {
    return;
  }
  run.alarmAt = at;
  run.timeTally = { ...run.timeTally, alarmWrites: run.timeTally.alarmWrites + 1 };
}
