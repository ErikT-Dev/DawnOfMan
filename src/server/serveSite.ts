import { connectToRoom } from "./connectToRoom";
import { handleSiteIntent } from "./handleSiteIntent";

const SITE_INTENT_PATH = "/api/site";
const CONNECT_PATH = /^\/api\/rooms\/(?<code>[A-Z0-9]{6})\/connect$/u;
const REJECTED_STATUS = 400;

export async function serveSite(request: Request, env: Env): Promise<Response | null> {
  const { pathname } = new URL(request.url);
  if (pathname === SITE_INTENT_PATH && request.method === "POST") {
    const reply = await handleSiteIntent(env, await request.text());
    return Response.json(reply, { status: reply.type === "rejected" ? REJECTED_STATUS : 200 });
  }
  const code = CONNECT_PATH.exec(pathname)?.groups?.["code"];
  if (code !== undefined && request.method === "GET") {
    return connectToRoom(request, env, code);
  }
  return null;
}
