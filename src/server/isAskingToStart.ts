import type { StoredRoom } from "./StoredRoom";

export function isAskingToStart(room: StoredRoom): boolean {
  return room.state === "waiting" && room.players.length === room.size;
}
