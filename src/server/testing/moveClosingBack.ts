import { env } from "cloudflare:workers";

export async function moveClosingBack(id: string, byMs: number): Promise<void> {
  await env.DB.prepare("UPDATE rooms SET closed_at = closed_at - ? WHERE id = ?")
    .bind(byMs, id)
    .run();
}
