import { nextAlarmOf } from "../../src/server/nextAlarmOf.ts";
import { setSimulatedAlarm } from "./setSimulatedAlarm.ts";
import type { SimulationRun } from "./SimulationRun.ts";

export function moveSimulatedAlarm(run: SimulationRun): void {
  const nextChangeAt = run.closeVotes.endsAt();
  setSimulatedAlarm(
    run,
    nextAlarmOf(run.memory.room.state, { nextChangeAt, now: run.now, whenOverdue: 0 }),
  );
}
