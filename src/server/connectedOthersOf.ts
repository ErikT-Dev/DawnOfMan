import type { AccountId } from "../shared/AccountId";
import { playersStillIn } from "./playersStillIn";
import type { RoomMatch } from "./RoomMatch";

export function connectedOthersOf(room: RoomMatch, caller: AccountId): ReadonlyArray<AccountId> {
  return playersStillIn(room)
    .filter(({ account, seat }) => account !== caller && !room.awaySeats.includes(seat))
    .map(({ account }) => account);
}
