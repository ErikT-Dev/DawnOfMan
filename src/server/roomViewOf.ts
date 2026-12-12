import type { RoomView } from "../shared/RoomView";
import { isAskingToStart } from "./isAskingToStart";
import type { StoredRoom } from "./StoredRoom";

export function roomViewOf(room: StoredRoom): RoomView {
  return {
    code: room.code,
    size: room.size,
    isPublic: room.isPublic,
    state: room.state,
    players: room.players.map(({ username }) => username),
    isAskingToStart: isAskingToStart(room),
    accepted: room.players
      .filter(({ account }) => room.accepted.includes(account))
      .map(({ username }) => username),
  };
}
