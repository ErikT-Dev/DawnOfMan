import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { RoomViewMessage } from "../shared/RoomViewMessage";
import type { AccountId } from "../shared/AccountId";
import { roomViewOf } from "./roomViewOf";
import type { RoomOwnKnowledge } from "./RoomOwnKnowledge";
import type { OpenRoom } from "./OpenRoom";

export function roomViewMessage(
  room: OpenRoom,
  viewer: AccountId,
  now: number,
  own: RoomOwnKnowledge,
): RoomViewMessage {
  return {
    type: "room_view",
    protocolVersion: PROTOCOL_VERSION,
    room: roomViewOf(room, viewer, now, own),
  };
}
