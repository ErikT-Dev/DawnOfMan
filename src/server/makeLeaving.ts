import type { Seat } from "../shared/Seat";
import { acceptServerAction } from "./acceptServerAction";
import type { RoomMatch } from "./RoomMatch";
import type { RoomMessageOutcome } from "./RoomMessageOutcome";

export function makeLeaving(
  room: RoomMatch,
  seats: readonly [Seat, ...ReadonlyArray<Seat>],
  leavesAt: number,
): RoomMessageOutcome {
  return acceptServerAction(room, `leave-${seats.join("-")}`, {
    type: "leave_match",
    by: seats[0],
    seats,
    receivedAt: leavesAt,
  });
}
