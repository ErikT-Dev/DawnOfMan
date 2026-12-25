import type { Seat } from "../shared/Seat";
import type { AccountId } from "../shared/AccountId";

export type RoomSeat = {
  readonly seat: Seat;
  readonly account: AccountId;
};
