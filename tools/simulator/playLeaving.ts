import { leaversIn } from "../../src/server/leaversIn.ts";
import type { RoomMessageOutcome } from "../../src/server/RoomMessageOutcome.ts";
import { closeWhenAccepted } from "./closeWhenAccepted.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";
import { moveSimulatedAlarm } from "./moveSimulatedAlarm.ts";
import { playServerAction } from "./playServerAction.ts";
import type { SimulationRun } from "./SimulationRun.ts";

export function playLeaving(
  run: SimulationRun,
  leaving: RoomMessageOutcome,
): ReadonlyArray<InvariantFinding> {
  run.stepLog.push(`seat ${String(leaving.accepted?.action.by)} leaves the match`);
  const findings = playServerAction(run, leaving);
  run.closeVotes.removeLeavers(leaversIn(run.memory.room).map(({ account }) => account));
  const closingFindings = closeWhenAccepted(run);
  if (run.memory.room.state.winners !== null) {
    run.closeVotes.end();
  }
  moveSimulatedAlarm(run);
  return [...findings, ...closingFindings];
}
