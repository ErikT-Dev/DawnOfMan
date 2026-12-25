import type { AccountId } from "../shared/AccountId";
import type { DayActions } from "./DayActions";
import type { RoomSeat } from "./RoomSeat";

export type StartMatch = (
  accounts: ReadonlyArray<AccountId>,
  dayActions: DayActions,
) => Promise<ReadonlyArray<RoomSeat>>;
