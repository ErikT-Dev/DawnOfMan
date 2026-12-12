import type { PlayerCount } from "../../src/rules/PlayerCount.ts";

export type SimulationOptions = {
  readonly seed: number;
  readonly players: PlayerCount;
  readonly maxSteps: number;
  readonly acceptedActions: number;
  readonly hostileShare: number;
  readonly shouldCheckInvariants: boolean;
};
