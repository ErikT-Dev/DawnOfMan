import { exportReplay } from "./exportReplay";
import { notFound } from "./notFound";
import { restartRoom } from "./restartRoom";
import { serveSite } from "./serveSite";

export { PasswordHasher } from "./PasswordHasher";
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
} satisfies ExportedHandler<Env>;
