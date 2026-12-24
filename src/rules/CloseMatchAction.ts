import type { Seat } from "../shared/Seat";

export type CloseMatchAction = {
  readonly type: "close_match";
  readonly by: Seat;
  readonly receivedAt: number;
};
