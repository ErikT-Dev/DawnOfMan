import { env } from "cloudflare:workers";

export async function databaseRows(): Promise<ReadonlyArray<unknown>> {
  const [accounts, rooms, logins] = await env.DB.batch([
    env.DB.prepare("SELECT * FROM accounts ORDER BY id"),
    env.DB.prepare("SELECT * FROM rooms ORDER BY id"),
    env.DB.prepare("SELECT * FROM logins ORDER BY token_hash"),
  ]);
  return [accounts?.results ?? [], rooms?.results ?? [], logins?.results ?? []];
}
