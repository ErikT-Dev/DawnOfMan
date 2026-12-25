import type { RoomView } from "../shared/RoomView";

export function clockOffsetMsOf(room: RoomView): number {
  return room.serverTime - Date.now();
}
