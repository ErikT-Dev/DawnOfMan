import type { SiteView } from "../shared/SiteView";
import { findRoom } from "./findRoom";
import { roomViewOf } from "./roomViewOf";
import type { StoredAccount } from "./StoredAccount";

export async function siteViewOf(db: D1Database, account: StoredAccount): Promise<SiteView> {
  const room = account.roomId === null ? null : await findRoom(db, { id: account.roomId });
  return {
    username: account.username,
    icon: account.icon,
    isRegistered: account.isRegistered,
    room: room === null ? null : roomViewOf(room, account.id),
  };
}
