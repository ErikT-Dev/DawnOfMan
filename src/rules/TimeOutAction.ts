import type { Seat } from "../shared/Seat";

export type TimeOutAction = {
  readonly type: "time_out";
  readonly by: Seat;
  readonly receivedAt: number;
};
