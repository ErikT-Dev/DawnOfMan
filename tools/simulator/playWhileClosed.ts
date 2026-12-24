import { makeContinuing } from "../../src/server/makeContinuing.ts";
import { memoryFromStorage } from "../../src/server/memoryFromStorage.ts";
import { START_QUESTION_LASTS_MS } from "../../src/server/START_QUESTION_LASTS_MS.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";
import { leavingAtRandom } from "./leavingAtRandom.ts";
import { moveSimulatedAlarm } from "./moveSimulatedAlarm.ts";
import { playLeaving } from "./playLeaving.ts";
import { playServerAction } from "./playServerAction.ts";
import { setSimulatedAlarm } from "./setSimulatedAlarm.ts";
import { SIMULATION_COUNTS } from "./SIMULATION_COUNTS.ts";
import type { SimulationRun } from "./SimulationRun.ts";
import { wakeRoom } from "./wakeRoom.ts";

export function playWhileClosed(run: SimulationRun): ReadonlyArray<InvariantFinding> {
  run.now += Math.floor(run.closingRng() * SIMULATION_COUNTS.longestBreakMs);
  wakeRoom(run, run.now);
  run.memory = memoryFromStorage(run.storage.sql);
  run.closeVotes.load();
  const leaving = leavingAtRandom(run, run.options.leavingWhileClosedShare);
  if (leaving !== null) {
    return playLeaving(run, leaving);
  }
  setSimulatedAlarm(run, run.now + START_QUESTION_LASTS_MS);
  run.stepLog.push("the players continue the match");
  const findings = playServerAction(run, makeContinuing(run.memory.room, run.now));
  moveSimulatedAlarm(run);
  return findings;
}
