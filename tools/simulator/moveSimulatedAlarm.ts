import { clockViewOf } from "../../src/rules/clockViewOf.ts";
import type { SimulationRun } from "./SimulationRun.ts";

export function moveSimulatedAlarm(run: SimulationRun): void {
  const deadline = clockViewOf(run.memory.room.state)?.deadline ?? null;
  if (deadline === run.alarmAt) {
    return;
  }
  run.alarmAt = deadline;
  run.timeTally = { ...run.timeTally, alarmWrites: run.timeTally.alarmWrites + 1 };
}
