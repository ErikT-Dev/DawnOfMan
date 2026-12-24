import type { RoomMessageOutcome } from "../../src/server/RoomMessageOutcome.ts";
import { deliverMessages } from "./deliverMessages.ts";
import { findOutcomeProblems } from "./findOutcomeProblems.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";
import { keepOutcome } from "./keepOutcome.ts";
import type { SimulationRun } from "./SimulationRun.ts";

export function playServerAction(
  run: SimulationRun,
  outcome: RoomMessageOutcome,
): ReadonlyArray<InvariantFinding> {
  const before = run.memory.room;
  keepOutcome(run, outcome);
  return findOutcomeProblems(
    run,
    before,
    outcome,
    deliverMessages(run, outcome.room, outcome.views),
  );
}
