import { env } from "cloudflare:workers";

export async function endOfMatchIn(id: string): Promise<number> {
  return Number(
    await env.DB.prepare("SELECT ended_at FROM replays WHERE room_id = ?")
      .bind(id)
      .first("ended_at"),
  );
}
