import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "./ACCOUNT_ID_SCHEMA";
import { PLAYER_ICON_SCHEMA } from "./PLAYER_ICON_SCHEMA";
import type { PublicRoomPlayerView } from "./PublicRoomPlayerView";

export const PUBLIC_ROOM_PLAYER_SCHEMA: v.GenericSchema<unknown, PublicRoomPlayerView> = v.object({
  account: v.nullable(ACCOUNT_ID_SCHEMA),
  username: v.string(),
  icon: PLAYER_ICON_SCHEMA,
});
