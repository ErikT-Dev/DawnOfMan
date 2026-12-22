import type { ClockKind } from "./ClockKind";
import type { Seat } from "./Seat";

export type ClockView = {
  readonly kind: ClockKind;
  readonly seat: Seat;
  readonly deadline: number;
  readonly freeTimeEndsAt: number;
};
