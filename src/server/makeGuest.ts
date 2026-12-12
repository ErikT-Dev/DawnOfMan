import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { SiteReply } from "../shared/SiteReply";
import { isValidUsername } from "./isValidUsername";
import { newAccountId } from "./newAccountId";
import { newSessionToken } from "./newSessionToken";
import { rejectedMessage } from "./rejectedMessage";
import { sha256Hex } from "./sha256Hex";

export async function makeGuest(db: D1Database, username: string): Promise<SiteReply> {
  if (!isValidUsername(username)) {
    return rejectedMessage(null, "username_invalid");
  }
  const token = newSessionToken();
  const inserted = await db
    .prepare(
      "INSERT INTO accounts (id, username, token_hash, registered, room_id, created_at) VALUES (?, ?, ?, 0, NULL, ?) ON CONFLICT DO NOTHING",
    )
    .bind(newAccountId(), username, await sha256Hex(token), Date.now())
    .run();
  if (inserted.meta.changes === 0) {
    return rejectedMessage(null, "username_taken");
  }
  return {
    type: "guest_made",
    protocolVersion: PROTOCOL_VERSION,
    token,
    view: { username, isRegistered: false, room: null },
  };
}
