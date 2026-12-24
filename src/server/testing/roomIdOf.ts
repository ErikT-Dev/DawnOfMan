import { env } from "cloudflare:workers";

export async function roomIdOf(code: string): Promise<string> {
  return String(await env.DB.prepare("SELECT id FROM rooms WHERE code = ?").bind(code).first("id"));
}
