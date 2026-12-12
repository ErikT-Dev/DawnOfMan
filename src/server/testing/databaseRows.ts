import { env } from "cloudflare:workers";

export async function databaseRows(): Promise<ReadonlyArray<unknown>> {
  const [accounts, rooms] = await env.DB.batch([
    env.DB.prepare("SELECT * FROM accounts ORDER BY id"),
    env.DB.prepare("SELECT * FROM rooms ORDER BY id"),
  ]);
  return [accounts?.results ?? [], rooms?.results ?? []];
}
