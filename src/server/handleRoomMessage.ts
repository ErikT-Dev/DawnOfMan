import type { ActionId } from "../shared/ActionId";
import { sharedViewOf } from "../rules/sharedViewOf";
import { parseClientMessage } from "../shared/parseClientMessage";
import type { ReasonCode } from "../shared/ReasonCode";
import type { SessionToken } from "../shared/SessionToken";
import type { AccountId } from "../shared/AccountId";
import { ACTIONS_PER_DAY } from "./ACTIONS_PER_DAY";
import { handleActionMessage } from "./handleActionMessage";
import { rejectedMessage } from "./rejectedMessage";
import type { RoomMatch } from "./RoomMatch";
import type { RoomMessageOutcome } from "./RoomMessageOutcome";
import { viewMessageFor } from "./viewMessageFor";

function refuse(
  room: RoomMatch,
  actionId: ActionId | null,
  reason: ReasonCode,
): RoomMessageOutcome {
  return { room, reply: rejectedMessage(actionId, reason), views: [], accepted: null };
}

export function handleRoomMessage(
  room: RoomMatch,
  raw: string,
  accountOf: (token: SessionToken) => AccountId | null,
  receivedAt: number,
  actionsPerDay: number = ACTIONS_PER_DAY,
): RoomMessageOutcome {
  const parsed = parseClientMessage(raw);
  if (!parsed.ok) {
    return refuse(room, null, parsed.error);
  }
  const message = parsed.value;
  const actionId = "actionId" in message ? message.actionId : null;
  const account = accountOf(message.token);
  if (account === null) {
    return refuse(room, actionId, "invalid_token");
  }
  const player = room.players.find((candidate) => candidate.account === account);
  if (player === undefined) {
    return refuse(room, actionId, "not_in_room");
  }
  if (message.type === "resync") {
    return {
      room,
      reply: viewMessageFor(
        room.state,
        player,
        receivedAt,
        sharedViewOf(room.state, room.awaySeats),
      ),
      views: [],
      accepted: null,
    };
  }
  if (!("stateVersion" in message)) {
    return refuse(room, actionId, "unknown_action");
  }
  return handleActionMessage(room, player, message, receivedAt, actionsPerDay);
}
