import type { OpenRoom } from "./OpenRoom";
import type { StoredRoom } from "./StoredRoom";

export function isOpenRoom(room: StoredRoom | null): room is OpenRoom {
  return room !== null && room.state !== "saved";
}
