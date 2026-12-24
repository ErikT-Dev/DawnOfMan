import { makeClosing } from "../../src/server/makeClosing.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";
import { playServerAction } from "./playServerAction.ts";
import type { SimulationRun } from "./SimulationRun.ts";

export function closeWhenAccepted(run: SimulationRun): ReadonlyArray<InvariantFinding> {
  if (run.memory.room.state.winners !== null || !run.closeVotes.isAcceptedByAll()) {
    return [];
  }
  const findings = playServerAction(run, makeClosing(run.memory.room, run.now));
  run.closeVotes.end();
  return findings;
}
