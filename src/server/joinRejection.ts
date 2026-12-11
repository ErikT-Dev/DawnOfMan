import type { ReasonCode } from "../shared/ReasonCode";
import type { StoredAccount } from "./StoredAccount";
import type { StoredRoom } from "./StoredRoom";

export function joinRejection(account: StoredAccount, room: StoredRoom | null): ReasonCode | null {
  if (account.roomId !== null) {
    return "already_busy";
  }
  if (room === null) {
    return "room_not_found";
  }
  if (room.state !== "waiting") {
    return "room_not_waiting";
  }
  return room.players.length >= room.size ? "room_full" : null;
}
