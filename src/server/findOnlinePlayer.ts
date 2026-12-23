import type { SessionToken } from "../shared/SessionToken";
import { findLogin } from "./findLogin";
import { findRoom } from "./findRoom";
import type { OnlinePlayer } from "./OnlinePlayer";

export async function findOnlinePlayer(
  db: D1Database,
  token: SessionToken | null,
): Promise<OnlinePlayer | null> {
  const login = await findLogin(db, token, Date.now());
  if (!login.ok) {
    return null;
  }
  const { id: account, username, icon, roomId } = login.value.account;
  const room = roomId === null ? null : await findRoom(db, { id: roomId });
  const status = room?.state === "running" ? "in_a_match" : "online";
  return { account, shown: { username, icon, status } };
}
