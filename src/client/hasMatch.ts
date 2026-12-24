import type { RoomView } from "../shared/RoomView";

export function hasMatch(room: RoomView): boolean {
  return room.state !== "waiting";
}
