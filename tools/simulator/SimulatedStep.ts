import type { Seat } from "../../src/shared/Seat.ts";

export type SimulatedStep = {
  readonly seat: Seat;
  readonly raw: string;
  readonly description: string;
};
