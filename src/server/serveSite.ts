import { connectToPlayersOnline } from "./connectToPlayersOnline";
import { connectToRoom } from "./connectToRoom";
import { handleSiteIntent } from "./handleSiteIntent";
import { publicSettingsAt } from "./publicSettingsAt";
import type { SiteCall } from "./SiteCall";
import { siteReplyResponse } from "./siteReplyResponse";

const SITE_INTENT_PATH = "/api/site";
const PLAYERS_ONLINE_PATH = "/api/players-online/connect";
const CONNECT_PATH = /^\/api\/rooms\/(?<code>[A-Z0-9]{6})\/connect$/u;

export async function serveSite(
  request: Request,
  env: Env,
  background: SiteCall["background"],
): Promise<Response | null> {
  const { pathname, origin } = new URL(request.url);
  if (pathname === SITE_INTENT_PATH && request.method === "POST") {
    const reply = await handleSiteIntent(env, await request.text(), {
      siteAddress: origin,
      background,
    });
    return siteReplyResponse(reply);
  }
  if (request.method !== "GET") {
    return null;
  }
  if (pathname === PLAYERS_ONLINE_PATH) {
    return connectToPlayersOnline(request, env);
  }
  const code = CONNECT_PATH.exec(pathname)?.groups?.["code"];
  if (code !== undefined) {
    return connectToRoom(request, env, code);
  }
  const settings = publicSettingsAt(pathname, env);
  return settings === null ? null : Response.json(settings);
}
