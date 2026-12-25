import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "./ACCOUNT_ID_SCHEMA";
import type { MessageRejection } from "./MessageRejection";
import { parseTypedMessage } from "./parseTypedMessage";
import { PLAYER_ICON_SCHEMA } from "./PLAYER_ICON_SCHEMA";
import { PLAYER_STATUSES } from "./PLAYER_STATUSES";
import { PUBLIC_ROOM_PLAYER_SCHEMA } from "./PUBLIC_ROOM_PLAYER_SCHEMA";
import type { Result } from "./Result";
import { ROOM_SIZES } from "./ROOM_SIZES";
import { SAVED_GAMES_SCHEMA } from "./SAVED_GAMES_SCHEMA";
import type { SiteListMessage } from "./SiteListMessage";

const SITE_LIST_MESSAGE_SCHEMA: v.GenericSchema<unknown, SiteListMessage> = v.variant("type", [
  v.object({
    type: v.literal("players_online"),
    protocolVersion: v.number(),
    players: v.array(
      v.object({
        account: ACCOUNT_ID_SCHEMA,
        username: v.string(),
        icon: PLAYER_ICON_SCHEMA,
        status: v.picklist(PLAYER_STATUSES),
      }),
    ),
  }),
  v.object({
    type: v.literal("public_rooms"),
    protocolVersion: v.number(),
    rooms: v.array(
      v.object({
        code: v.string(),
        size: v.picklist(ROOM_SIZES),
        players: v.array(PUBLIC_ROOM_PLAYER_SCHEMA),
      }),
    ),
  }),
  v.object({
    type: v.literal("saved_games"),
    protocolVersion: v.number(),
    games: SAVED_GAMES_SCHEMA,
  }),
]);

export function parseSiteListMessage(raw: string): Result<SiteListMessage, MessageRejection> {
  return parseTypedMessage(raw, {
    types: ["players_online", "public_rooms", "saved_games"],
    schema: SITE_LIST_MESSAGE_SCHEMA,
  });
}
