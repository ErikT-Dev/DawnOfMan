import { env } from "cloudflare:workers";
import { newAccountId } from "../newAccountId";
import { newSessionToken } from "../newSessionToken";
import { sha256Hex } from "../sha256Hex";

const INSERT_AS_OLD_CODE =
  "INSERT INTO accounts (id, username, token_hash, registered, room_id, created_at) VALUES (?, ?, ?, 0, NULL, ?)";

export async function insertGuestOfOldCode(username: string, madeAt: number): Promise<string> {
  const token = newSessionToken();
  await env.DB.prepare(INSERT_AS_OLD_CODE)
    .bind(newAccountId(), username, await sha256Hex(token), madeAt)
    .run();
  return token;
}
