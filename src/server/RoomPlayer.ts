import type { Seat } from "../shared/Seat";
import type { AccountId } from "../shared/AccountId";

export type RoomPlayer = {
  readonly seat: Seat;
  readonly account: AccountId;
  readonly stateVersion: number;
};
