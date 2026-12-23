import { connectToPlayersOnline } from "./connectToPlayersOnline";
import { connectToRoom } from "./connectToRoom";
import { handleSiteIntent } from "./handleSiteIntent";
import { humanCheckSettingsOf } from "./humanCheckSettingsOf";

const SITE_INTENT_PATH = "/api/site";
const HUMAN_CHECK_PATH = "/api/human-check";
const PLAYERS_ONLINE_PATH = "/api/players-online/connect";
const CONNECT_PATH = /^\/api\/rooms\/(?<code>[A-Z0-9]{6})\/connect$/u;
const REJECTED_STATUS = 400;

export async function serveSite(request: Request, env: Env): Promise<Response | null> {
  const { pathname, origin } = new URL(request.url);
  if (pathname === SITE_INTENT_PATH && request.method === "POST") {
    const reply = await handleSiteIntent(env, await request.text(), origin);
    return Response.json(reply, { status: reply.type === "rejected" ? REJECTED_STATUS : 200 });
  }
  if (pathname === HUMAN_CHECK_PATH && request.method === "GET") {
    const settings = humanCheckSettingsOf(env);
    return settings === null ? null : Response.json(settings);
  }
  if (pathname === PLAYERS_ONLINE_PATH && request.method === "GET") {
    return connectToPlayersOnline(request, env);
  }
  const code = CONNECT_PATH.exec(pathname)?.groups?.["code"];
  if (code !== undefined && request.method === "GET") {
    return connectToRoom(request, env, code);
  }
  return null;
}
