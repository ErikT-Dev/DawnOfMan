import type { SiteView } from "../shared/SiteView";
import { findRoom } from "./findRoom";
import { findSavedGames } from "./findSavedGames";
import { isOpenRoom } from "./isOpenRoom";
import { readOwnEmail } from "./readOwnEmail";
import { roomViewOf } from "./roomViewOf";
import type { StoredAccount } from "./StoredAccount";

export async function siteViewOf(db: D1Database, account: StoredAccount): Promise<SiteView> {
  const [room, email, savedGames] = await Promise.all([
    account.roomId === null ? null : findRoom(db, { id: account.roomId }),
    account.isRegistered ? readOwnEmail(db, account.id) : null,
    findSavedGames(db, account.id),
  ]);
  return {
    account: account.id,
    username: account.username,
    icon: account.icon,
    isRegistered: account.isRegistered,
    email,
    room: isOpenRoom(room) ? roomViewOf(room, account.id, Date.now()) : null,
    savedGames,
  };
}
