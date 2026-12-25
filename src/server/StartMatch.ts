import type { AccountId } from "../shared/AccountId";
import type { RoomSeat } from "./RoomSeat";

export type StartMatch = (accounts: ReadonlyArray<AccountId>) => Promise<ReadonlyArray<RoomSeat>>;
