import { SIMULATION_COUNTS } from "./SIMULATION_COUNTS.ts";
import type { SimulationRun } from "./SimulationRun.ts";

export function isVoteStepNext(run: SimulationRun): boolean {
  const share =
    run.closeVotes.current(run.now) === null
      ? run.options.closeVoteShare
      : SIMULATION_COUNTS.closeVoteAnswerShare;
  return run.closingRng() < share;
}
