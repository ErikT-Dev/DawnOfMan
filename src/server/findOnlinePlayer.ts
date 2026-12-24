import type { SessionToken } from "../shared/SessionToken";
import { findLogin } from "./findLogin";
import { findRoom } from "./findRoom";
import { hasUnfinishedMatch } from "./hasUnfinishedMatch";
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
  const isPlaying = room?.state === "running" && (await hasUnfinishedMatch(db, account, room.id));
  return { account, shown: { username, icon, status: isPlaying ? "in_a_match" : "online" } };
}
