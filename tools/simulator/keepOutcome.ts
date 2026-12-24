import type { RoomMessageOutcome } from "../../src/server/RoomMessageOutcome.ts";
import { saveAcceptedAction } from "../../src/server/saveAcceptedAction.ts";
import type { SimulationRun } from "./SimulationRun.ts";
import { tallyAcceptedAction } from "./tallyAcceptedAction.ts";
import { tallyCardAction } from "./tallyCardAction.ts";
import { tallyTurnStart } from "./tallyTurnStart.ts";

export function keepOutcome(run: SimulationRun, outcome: RoomMessageOutcome): void {
  if (outcome.accepted === null) {
    run.memory = { ...run.memory, room: outcome.room };
    return;
  }
  const states = { before: run.memory.room.state, after: outcome.room.state };
  run.tally = tallyAcceptedAction(run.tally, outcome.accepted.action, states);
  run.cardTally = tallyCardAction(run.cardTally, outcome.accepted.action, states);
  run.timeTally = tallyTurnStart(run.timeTally, states.before, states.after);
  run.memory = { room: outcome.room, actionCount: run.memory.actionCount + 1 };
  const rows = saveAcceptedAction(run.storage.sql, run.memory, outcome.accepted);
  run.mostRowsWritten = Math.max(run.mostRowsWritten, rows);
  run.largestStateRowBytes = Math.max(run.largestStateRowBytes, run.storage.stateRowBytes());
}
