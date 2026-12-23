import { env } from "cloudflare:workers";

export async function lastUseOf(username: string): Promise<unknown> {
  return env.DB.prepare(
    "SELECT logins.last_used_at FROM logins JOIN accounts ON accounts.id = account_id WHERE username = ?",
  )
    .bind(username)
    .first("last_used_at");
}
