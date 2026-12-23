import type { RoomView } from "../shared/RoomView";
import type { AccountId } from "./AccountId";
import { startQuestionEndsAt } from "./startQuestionEndsAt";
import type { StoredRoom } from "./StoredRoom";

export function roomViewOf(room: StoredRoom, viewer: AccountId, now: number): RoomView {
  return {
    code: room.code,
    size: room.size,
    isPublic: room.isPublic,
    state: room.state,
    players: room.players.map(({ account, username, icon }, place) => ({
      username,
      icon,
      isYou: account === viewer,
      isOwner: room.state === "waiting" && place === 0,
      hasAccepted: room.accepted.includes(account),
    })),
    startQuestionEndsAt: startQuestionEndsAt(room, now),
    serverTime: now,
  };
}
