import { acceptServerAction } from "./acceptServerAction";
import type { RoomMatch } from "./RoomMatch";
import type { RoomMessageOutcome } from "./RoomMessageOutcome";

export function makeContinuing(room: RoomMatch, continuesAt: number): RoomMessageOutcome {
  return acceptServerAction(room, `continue-${String(continuesAt)}`, {
    type: "continue_match",
    by: room.state.turn,
    receivedAt: continuesAt,
  });
}
