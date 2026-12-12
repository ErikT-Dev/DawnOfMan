import type { ActionId } from "../shared/ActionId";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Seat } from "../shared/Seat";

export type RejectedAction = {
  readonly seat: Seat;
  readonly actionId: ActionId;
  readonly reason: ReasonCode;
};
