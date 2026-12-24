import { env } from "cloudflare:workers";
import { givePassword } from "./givePassword";

export async function registerWithPassword(username: string): Promise<string> {
  await env.DB.prepare("UPDATE accounts SET registered = 1 WHERE username = ?")
    .bind(username)
    .run();
  return givePassword(username);
}
