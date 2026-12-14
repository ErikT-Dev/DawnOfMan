import type { Rng } from "../../src/rules/Rng.ts";
import type { PlayerView } from "../../src/shared/PlayerView.ts";
import type { Seat } from "../../src/shared/Seat.ts";

export type StepContext = {
  readonly actingSeat: Seat;
  readonly seats: ReadonlyArray<Seat>;
  readonly heldViews: ReadonlyMap<Seat, PlayerView>;
  readonly lastActionMessages: ReadonlyMap<Seat, string>;
  readonly tokenOf: (seat: Seat) => string;
  readonly stepNumber: number;
  readonly rng: Rng;
};
