import type { SiteReply } from "../shared/SiteReply";
import { findAccount } from "./findAccount";
import { findOwnRoom } from "./findOwnRoom";
import { leaveUnlessPlaying } from "./leaveUnlessPlaying";
import { playerInRoom } from "./playerInRoom";
import { refreshRoom } from "./refreshRoom";
import { rejectedMessage } from "./rejectedMessage";
import { siteViewMessage } from "./siteViewMessage";
import { siteViewOf } from "./siteViewOf";
import type { StoredAccount } from "./StoredAccount";

export async function leaveRoom(
  env: Env,
  account: StoredAccount,
  code: string,
): Promise<SiteReply> {
  const db = env.DB;
  const room = await findOwnRoom(db, account, code);
  if (room === null) {
    return rejectedMessage(null, "not_in_room");
  }
  if (room.state === "running") {
    return rejectedMessage(null, "room_not_waiting");
  }
  const [freed] = await db.batch([...leaveUnlessPlaying(db, playerInRoom(account.id, room.id))]);
  if ((freed?.meta.changes ?? 0) > 0) {
    await refreshRoom(env, room.id);
    return siteViewMessage(await siteViewOf(db, { ...account, roomId: null }));
  }
  const current = await findAccount(db, account.id);
  return rejectedMessage(null, current?.roomId === room.id ? "room_not_waiting" : "not_in_room");
}
