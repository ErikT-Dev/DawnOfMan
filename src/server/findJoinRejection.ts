import type { ReasonCode } from "../shared/ReasonCode";
import { findBusyRejection } from "./findBusyRejection";
import { hasRejoinWait } from "./hasRejoinWait";
import { isContinuing } from "./isContinuing";
import { isOpenRoom } from "./isOpenRoom";
import type { StoredAccount } from "./StoredAccount";
import type { StoredRoom } from "./StoredRoom";

export async function findJoinRejection(
  env: Env,
  account: StoredAccount,
  room: StoredRoom | null,
): Promise<ReasonCode | null> {
  const busy = await findBusyRejection(env, account);
  if (busy !== null) {
    return busy;
  }
  if (!isOpenRoom(room) || isContinuing(room)) {
    return "room_not_found";
  }
  if (room.state !== "waiting") {
    return "room_not_waiting";
  }
  if (room.players.length >= room.size) {
    return "room_full";
  }
  return (await hasRejoinWait(env.DB, account.id, room.id)) ? "rejoin_wait" : null;
}
