import type { Seat } from "../shared/Seat";

export type ContinueMatchAction = {
  readonly type: "continue_match";
  readonly by: Seat;
  readonly receivedAt: number;
};
