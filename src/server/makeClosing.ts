import * as v from "valibot";
import { apply } from "../rules/apply";
import type { CloseMatchAction } from "../rules/CloseMatchAction";
import { ACTION_ID_SCHEMA } from "../shared/ACTION_ID_SCHEMA";
import { SERVER_ACTION_ID_PREFIX } from "../shared/SERVER_ACTION_ID_PREFIX";
import { acceptAction } from "./acceptAction";
import type { RoomMatch } from "./RoomMatch";
import type { RoomMessageOutcome } from "./RoomMessageOutcome";

export function makeClosing(room: RoomMatch, closesAt: number): RoomMessageOutcome {
  const action: CloseMatchAction = {
    type: "close_match",
    by: room.state.turn,
    receivedAt: closesAt,
  };
  const result = apply(room.state, action);
  if (!result.ok) {
    throw new Error(`closing the match was refused: ${result.error}`);
  }
  const actionId = v.parse(ACTION_ID_SCHEMA, `${SERVER_ACTION_ID_PREFIX}close-${String(closesAt)}`);
  return acceptAction(room, { actionId, action }, result.value);
}
