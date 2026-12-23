import { env } from "cloudflare:workers";
import * as v from "valibot";
import { PLAYER_ICON_SCHEMA } from "../../shared/PLAYER_ICON_SCHEMA";
import type { PlayerIcon } from "../../shared/PlayerIcon";
import { readStoredJson } from "../readStoredJson";

export async function iconOf(username: string): Promise<PlayerIcon> {
  const icon = await env.DB.prepare("SELECT icon FROM accounts WHERE username = ?")
    .bind(username)
    .first("icon");
  return readStoredJson(v.parse(v.string(), icon), PLAYER_ICON_SCHEMA);
}
