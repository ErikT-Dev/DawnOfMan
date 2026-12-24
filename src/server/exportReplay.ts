import { findReplayRoom } from "./findReplayRoom";
import { hasSiteSecret } from "./hasSiteSecret";
import { notFound } from "./notFound";

const REPLAY_PATH =
  /^\/site\/(?:rooms\/(?<room>[\w-]{1,64})|room-codes\/(?<code>[A-Z0-9]{6}))\/replay$/u;

export async function exportReplay(request: Request, env: Env): Promise<Response | null> {
  const path = REPLAY_PATH.exec(new URL(request.url).pathname)?.groups;
  if (path === undefined || request.method !== "GET") {
    return null;
  }
  if (!(await hasSiteSecret(request, env))) {
    return notFound();
  }
  const code = path["code"];
  const room = code === undefined ? path["room"] : await findReplayRoom(env.DB, code);
  const replay = room ? await env.ROOMS.getByName(room).replay() : null;
  return replay === null
    ? notFound()
    : new Response(replay, { headers: { "Content-Type": "application/json" } });
}
