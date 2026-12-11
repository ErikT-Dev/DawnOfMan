import { findRoom } from "./findRoom";
import { hasSiteSecret } from "./hasSiteSecret";
import { notFound } from "./notFound";

const RESTART_PATH = /^\/site\/room-codes\/(?<code>[A-Z0-9]{6})\/restart$/u;

export async function restartRoom(request: Request, env: Env): Promise<Response | null> {
  const code = RESTART_PATH.exec(new URL(request.url).pathname)?.groups?.["code"];
  if (code === undefined || request.method !== "POST") {
    return null;
  }
  if (!(await hasSiteSecret(request, env))) {
    return notFound();
  }
  const room = await findRoom(env.DB, { code });
  if (room === null) {
    return notFound();
  }
  await env.ROOMS.getByName(room.id)
    .restart()
    .catch(() => undefined);
  return new Response(null, { status: 204 });
}
