import type { MakeGuestIntent } from "../shared/MakeGuestIntent";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { SiteReply } from "../shared/SiteReply";
import { endOfUtcDay } from "./endOfUtcDay";
import { isValidUsername } from "./isValidUsername";
import { newAccountId } from "./newAccountId";
import { newSessionToken } from "./newSessionToken";
import { passesHumanCheck } from "./passesHumanCheck";
import { randomPlayerIcon } from "./randomPlayerIcon";
import { rejectedMessage } from "./rejectedMessage";
import { sha256Hex } from "./sha256Hex";

const INSERT_GUEST = `INSERT INTO accounts (id, username, token_hash, icon, registered, room_id, created_at,
login_recorded) VALUES (?1, ?2, ?3, ?4, 0, NULL, ?5, 1) ON CONFLICT DO NOTHING`;

const LOG_GUEST_IN = `INSERT INTO logins (token_hash, account_id, last_used_at)
SELECT token_hash, id, ?2 FROM accounts WHERE id = ?1`;

export async function makeGuest(env: Env, intent: MakeGuestIntent): Promise<SiteReply> {
  const { username, humanCheck } = intent;
  if (!isValidUsername(username)) {
    return rejectedMessage(null, "username_invalid");
  }
  if (!(await passesHumanCheck(env, humanCheck))) {
    return rejectedMessage(null, "human_check_failed");
  }
  const id = newAccountId();
  const icon = randomPlayerIcon();
  const token = newSessionToken();
  const now = Date.now();
  const [inserted] = await env.DB.batch([
    env.DB.prepare(INSERT_GUEST).bind(
      id,
      username,
      await sha256Hex(token),
      JSON.stringify(icon),
      now,
    ),
    env.DB.prepare(LOG_GUEST_IN).bind(id, endOfUtcDay(now)),
  ]);
  if (inserted?.meta.changes === 0) {
    return rejectedMessage(null, "username_taken");
  }
  return {
    type: "guest_made",
    protocolVersion: PROTOCOL_VERSION,
    token,
    view: {
      account: id,
      username,
      icon,
      isRegistered: false,
      email: null,
      room: null,
      savedGames: [],
    },
  };
}
