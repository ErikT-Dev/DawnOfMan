import { exportReplay } from "./exportReplay";
import { notFound } from "./notFound";
import { serveSite } from "./serveSite";

export { Room } from "./Room";

export default {
  async fetch(request, env): Promise<Response> {
    return (await exportReplay(request, env)) ?? (await serveSite(request, env)) ?? notFound();
  },
} satisfies ExportedHandler<Env>;
