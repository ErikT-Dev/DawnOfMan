import * as v from "valibot";
import { apply } from "../rules/apply";
import type { GameAction } from "../rules/GameAction";
import { ACTION_ID_SCHEMA } from "../shared/ACTION_ID_SCHEMA";
import { SERVER_ACTION_ID_PREFIX } from "../shared/SERVER_ACTION_ID_PREFIX";
import { acceptAction } from "./acceptAction";
import type { RoomMatch } from "./RoomMatch";
import type { RoomMessageOutcome } from "./RoomMessageOutcome";

export function acceptServerAction(
  room: RoomMatch,
  name: string,
  action: GameAction,
): RoomMessageOutcome {
  const result = apply(room.state, action);
  if (!result.ok) {
    throw new Error(`the server's own ${action.type} was refused: ${result.error}`);
  }
  const actionId = v.parse(ACTION_ID_SCHEMA, `${SERVER_ACTION_ID_PREFIX}${name}`);
  return acceptAction(room, { actionId, action }, result.value);
}
