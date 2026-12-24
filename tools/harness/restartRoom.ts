import type { TestHarness } from "wrangler";
import type { SiteBindings } from "./SiteBindings.ts";

export async function restartRoom(server: TestHarness, roomId: string): Promise<void> {
  const env = await server.getWorker<SiteBindings>().getEnv();
  await env.ROOMS.getByName(roomId)
    .restart()
    .catch(() => undefined);
}
