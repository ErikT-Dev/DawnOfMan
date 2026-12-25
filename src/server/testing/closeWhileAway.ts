import { env } from "cloudflare:workers";
import { letTimeAwayPass } from "./letTimeAwayPass";

const EVERYONE_AWAY_LASTS_MS = 300_000;

export async function closeWhileAway(id: string): Promise<void> {
  await letTimeAwayPass(id, EVERYONE_AWAY_LASTS_MS);
  await env.ROOMS.getByName(id).refresh();
}
