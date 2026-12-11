import type { Seat } from "../shared/Seat";
import type { AccountId } from "./AccountId";

export type RoomSeat = {
  readonly seat: Seat;
  readonly account: AccountId;
};
