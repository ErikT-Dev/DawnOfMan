import { runInDurableObject } from "cloudflare:test";
import { env } from "cloudflare:workers";

export async function moveMatchEndBack(id: string, byMs: number): Promise<void> {
  await env.DB.prepare("UPDATE replays SET ended_at = ended_at - ?1 WHERE room_id = ?2")
    .bind(byMs, id)
    .run();
  await runInDurableObject(env.ROOMS.getByName(id), (instance, { storage }) => {
    storage.sql.exec("UPDATE match_replays SET ended_at = ended_at - ?", byMs);
  });
}
