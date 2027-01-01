import type { Rng } from "../../src/rules/Rng.ts";
import type { SimulationRun } from "./SimulationRun.ts";
import type { StepContext } from "./StepContext.ts";
import { tokenOfSeat } from "./tokenOfSeat.ts";

export function stepContextOf(run: SimulationRun, rng: Rng): StepContext {
  const { room } = run.memory;
  return {
    actingSeat: room.state.waitingChoice?.by ?? room.state.turn,
    seats: room.players.map(({ seat }) => seat),
    heldViews: run.heldViews,
    lastActionMessages: run.lastActionMessages,
    tokenOf: (seat) => tokenOfSeat(run, seat),
    stepNumber: run.stepLog.length + 1,
    rng,
  };
}
