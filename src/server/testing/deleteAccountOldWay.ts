import { evictDurableObject } from "cloudflare:test";
import { env } from "cloudflare:workers";

export async function deleteAccountOldWay(username: string, roomId: string): Promise<void> {
  await env.DB.prepare("DELETE FROM accounts WHERE username = ?").bind(username).run();
  await evictDurableObject(env.ROOMS.getByName(roomId));
}
