import * as v from "valibot";
import type { MessageRejection } from "./MessageRejection";
import { parseTypedMessage } from "./parseTypedMessage";
import { PLAYER_ICON_SCHEMA } from "./PLAYER_ICON_SCHEMA";
import { PLAYER_STATUSES } from "./PLAYER_STATUSES";
import type { PlayersOnlineMessage } from "./PlayersOnlineMessage";
import type { Result } from "./Result";

const PLAYERS_ONLINE_MESSAGE_SCHEMA: v.GenericSchema<unknown, PlayersOnlineMessage> = v.object({
  type: v.literal("players_online"),
  protocolVersion: v.number(),
  players: v.array(
    v.object({
      username: v.string(),
      icon: PLAYER_ICON_SCHEMA,
      status: v.picklist(PLAYER_STATUSES),
    }),
  ),
});

export function parsePlayersOnlineMessage(
  raw: string,
): Result<PlayersOnlineMessage, MessageRejection> {
  return parseTypedMessage(raw, {
    types: ["players_online"],
    schema: PLAYERS_ONLINE_MESSAGE_SCHEMA,
  });
}
