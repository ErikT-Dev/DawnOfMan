import { answerMaintenancePassRequest } from "./answerMaintenancePassRequest";
import { answerMaintenanceRequest } from "./answerMaintenanceRequest";
import { answerTestRoomRequest } from "./answerTestRoomRequest";
import { deleteExpiredSavedGames } from "./deleteExpiredSavedGames";
import { exportReplay } from "./exportReplay";
import { notFound } from "./notFound";
import { playersOnlineStub } from "./playersOnlineStub";
import { refreshPublicRooms } from "./refreshPublicRooms";
import { refreshWaitingRooms } from "./refreshWaitingRooms";
import { restartRoom } from "./restartRoom";
import { runDailyCleanup } from "./runDailyCleanup";
import { serveSite } from "./serveSite";

export { PasswordHasher } from "./PasswordHasher";
export { PlayersOnline } from "./PlayersOnline";
export { Room } from "./Room";

export default {
  async fetch(request, env, context): Promise<Response> {
    return (
      (await exportReplay(request, env)) ??
      (await restartRoom(request, env)) ??
      (await answerTestRoomRequest(request, env)) ??
      (await answerMaintenanceRequest(request, env)) ??
      (await answerMaintenancePassRequest(request, env)) ??
      (await serveSite(request, env, context)) ??
      notFound()
    );
  },

  async scheduled(controller, env): Promise<void> {
    await runDailyCleanup(env, Date.now());
    await deleteExpiredSavedGames(env, Date.now());
    await playersOnlineStub(env).refreshEveryone();
    await refreshWaitingRooms(env);
    await refreshPublicRooms(env);
  },
} satisfies ExportedHandler<Env>;
