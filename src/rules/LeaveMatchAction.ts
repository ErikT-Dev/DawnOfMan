import type { Seat } from "../shared/Seat";

export type LeaveMatchAction = {
  readonly type: "leave_match";
  readonly by: Seat;
  readonly seats: ReadonlyArray<Seat>;
  readonly receivedAt: number;
};
