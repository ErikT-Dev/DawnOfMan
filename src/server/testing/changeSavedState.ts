import { evictDurableObject, runInDurableObject } from "cloudflare:test";
import { env } from "cloudflare:workers";

export async function changeSavedState(id: string, change: string, value: string): Promise<void> {
  await runInDurableObject(env.ROOMS.getByName(id), (instance, { storage }) => {
    storage.sql.exec(`UPDATE saved_match SET state = ${change}`, value);
  });
  await evictDurableObject(env.ROOMS.getByName(id));
}
