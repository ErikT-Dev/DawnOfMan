import { env } from "cloudflare:workers";

export async function setLastUse(username: string, lastUsedAt: number): Promise<void> {
  await env.DB.prepare(
    "UPDATE logins SET last_used_at = ?1 WHERE account_id = (SELECT id FROM accounts WHERE username = ?2)",
  )
    .bind(lastUsedAt, username)
    .run();
}
