import { acceptServerAction } from "./acceptServerAction";
import type { RoomMatch } from "./RoomMatch";
import type { RoomMessageOutcome } from "./RoomMessageOutcome";

export function makeClosing(room: RoomMatch, closesAt: number): RoomMessageOutcome {
  return acceptServerAction(room, `close-${String(closesAt)}`, {
    type: "close_match",
    by: room.state.turn,
    receivedAt: closesAt,
  });
}
