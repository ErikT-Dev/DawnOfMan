import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { SiteReply } from "../shared/SiteReply";
import { endOfUtcDay } from "./endOfUtcDay";
import { isValidUsername } from "./isValidUsername";
import { newAccountId } from "./newAccountId";
import { newSessionToken } from "./newSessionToken";
import { rejectedMessage } from "./rejectedMessage";
import { sha256Hex } from "./sha256Hex";

const INSERT_GUEST = `INSERT INTO accounts (id, username, token_hash, registered, room_id, created_at)
VALUES (?1, ?2, ?3, 0, NULL, ?4) ON CONFLICT DO NOTHING`;

const LOG_GUEST_IN = `INSERT INTO logins (token_hash, account_id, last_used_at)
SELECT token_hash, id, ?2 FROM accounts WHERE id = ?1`;

export async function makeGuest(db: D1Database, username: string): Promise<SiteReply> {
  if (!isValidUsername(username)) {
    return rejectedMessage(null, "username_invalid");
  }
  const id = newAccountId();
  const token = newSessionToken();
  const now = Date.now();
  const [inserted] = await db.batch([
    db.prepare(INSERT_GUEST).bind(id, username, await sha256Hex(token), now),
    db.prepare(LOG_GUEST_IN).bind(id, endOfUtcDay(now)),
  ]);
  if (inserted?.meta.changes === 0) {
    return rejectedMessage(null, "username_taken");
  }
  return {
    type: "guest_made",
    protocolVersion: PROTOCOL_VERSION,
    token,
    view: { username, isRegistered: false, room: null },
  };
}
