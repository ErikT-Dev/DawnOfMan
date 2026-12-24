import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { RoomViewMessage } from "../shared/RoomViewMessage";
import type { AccountId } from "./AccountId";
import { roomViewOf } from "./roomViewOf";
import type { RoomOwnKnowledge } from "./RoomOwnKnowledge";
import type { StoredRoom } from "./StoredRoom";

export function roomViewMessage(
  room: StoredRoom,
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
