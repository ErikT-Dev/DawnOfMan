import type { PlayerCount } from "../../src/rules/PlayerCount.ts";
import type { SimulatedStart } from "./SimulatedStart.ts";

export type SimulationOptions = {
  readonly seed: number;
  readonly players: PlayerCount;
  readonly start: SimulatedStart;
  readonly maxSteps: number;
  readonly maxRounds: number;
  readonly acceptedActions: number;
  readonly hostileShare: number;
  readonly reorderShare: number;
  readonly undoShare: number;
  readonly leavingShare: number;
  readonly leavingWhileClosedShare: number;
  readonly closeVoteShare: number;
  readonly longestThinkMs: number;
  readonly shouldCheckInvariants: boolean;
};
