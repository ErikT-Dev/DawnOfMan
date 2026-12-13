import type { Seat } from "../../src/shared/Seat.ts";

export type ActionMessageParts = {
  readonly seat: Seat;
  readonly token: string;
  readonly protocolVersion: number;
  readonly stateVersionShift: number;
};
