import { hasSiteSecret } from "./hasSiteSecret";
import { notFound } from "./notFound";

const REPLAY_PATH = /^\/site\/rooms\/(?<room>[\w-]{1,64})\/replay$/u;

export async function exportReplay(request: Request, env: Env): Promise<Response | null> {
  const room = REPLAY_PATH.exec(new URL(request.url).pathname)?.groups?.["room"];
  if (room === undefined || request.method !== "GET") {
    return null;
  }
  if (!(await hasSiteSecret(request, env))) {
    return notFound();
  }
  const replay = await env.ROOMS.getByName(room).replay();
  return replay === null
    ? notFound()
    : new Response(replay, { headers: { "Content-Type": "application/json" } });
}
