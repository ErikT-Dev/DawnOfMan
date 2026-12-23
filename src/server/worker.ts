import { exportReplay } from "./exportReplay";
import { notFound } from "./notFound";
import { playersOnlineStub } from "./playersOnlineStub";
import { restartRoom } from "./restartRoom";
import { runDailyCleanup } from "./runDailyCleanup";
import { serveSite } from "./serveSite";

export { PasswordHasher } from "./PasswordHasher";
export { PlayersOnline } from "./PlayersOnline";
export { Room } from "./Room";

export default {
  async fetch(request, env): Promise<Response> {
    return (
      (await exportReplay(request, env)) ??
      (await restartRoom(request, env)) ??
      (await serveSite(request, env)) ??
      notFound()
    );
  },

  async scheduled(controller, env): Promise<void> {
    await runDailyCleanup(env.DB, Date.now());
    await playersOnlineStub(env).refreshEveryone();
  },
} satisfies ExportedHandler<Env>;
