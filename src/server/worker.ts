import { exportReplay } from "./exportReplay";
import { notFound } from "./notFound";

export { Room } from "./Room";

export default {
  async fetch(request, env): Promise<Response> {
    return (await exportReplay(request, env)) ?? notFound();
  },
} satisfies ExportedHandler<Env>;
