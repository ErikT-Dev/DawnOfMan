import { evictDurableObject, runInDurableObject } from "cloudflare:test";
import { env } from "cloudflare:workers";

export async function letTimeAwayPass(id: string, byMs: number): Promise<void> {
  const stub = env.ROOMS.getByName(id);
  await runInDurableObject(stub, (instance, { storage }) => {
    storage.sql.exec("UPDATE everyone_away SET away_at = away_at - ?", byMs);
  });
  await evictDurableObject(stub);
}
