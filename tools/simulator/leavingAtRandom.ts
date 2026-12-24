import { hasTribeLeft } from "../../src/rules/hasTribeLeft.ts";
import { pickAtRandom } from "../../src/rules/pickAtRandom.ts";
import { makeLeaving } from "../../src/server/makeLeaving.ts";
import type { RoomMessageOutcome } from "../../src/server/RoomMessageOutcome.ts";
import type { SimulationRun } from "./SimulationRun.ts";

export function leavingAtRandom(run: SimulationRun): RoomMessageOutcome | null {
  if (run.leavingRng() >= run.options.leavingShare) {
    return null;
  }
  const { room } = run.memory;
  const stillIn = room.state.tribes.filter((tribe) => !hasTribeLeft(tribe));
  const leaver = pickAtRandom(stillIn, run.leavingRng);
  return leaver === undefined ? null : makeLeaving(room, [leaver.seat], run.now);
}
