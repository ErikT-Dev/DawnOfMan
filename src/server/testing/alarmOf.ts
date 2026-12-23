import { runInDurableObject } from "cloudflare:test";
import { env } from "cloudflare:workers";

export async function alarmOf(id: string): Promise<number | null> {
  return runInDurableObject(env.ROOMS.getByName(id), async (instance, state) =>
    state.storage.getAlarm(),
  );
}
