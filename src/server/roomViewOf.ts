import type { RoomView } from "../shared/RoomView";
import type { AccountId } from "./AccountId";
import { isAskingToStart } from "./isAskingToStart";
import type { StoredRoom } from "./StoredRoom";

export function roomViewOf(room: StoredRoom, viewer: AccountId): RoomView {
  return {
    code: room.code,
    size: room.size,
    isPublic: room.isPublic,
    state: room.state,
    players: room.players.map(({ account, username, icon }) => ({
      username,
      icon,
      isYou: account === viewer,
      hasAccepted: room.accepted.includes(account),
    })),
    isAskingToStart: isAskingToStart(room),
  };
}
