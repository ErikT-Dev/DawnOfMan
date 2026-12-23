import { env } from "cloudflare:workers";
import { derivePasswordHash } from "../derivePasswordHash";

const PASSWORD = "hunter-gatherer";
const SALT = "ab".repeat(16);
const CHEAP_COST = { rounds: 1, iterationsPerRound: 1 };

export async function givePassword(username: string): Promise<string> {
  const hash = await derivePasswordHash(PASSWORD, SALT, CHEAP_COST);
  await env.DB.prepare("UPDATE accounts SET password_hash = ?1 WHERE username = ?2")
    .bind(`pbkdf2-sha256:1x1:${SALT}:${hash}`, username)
    .run();
  return PASSWORD;
}
