import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "./ACCOUNT_ID_SCHEMA";
import type { HistoryPlayerView } from "./HistoryPlayerView";
import { PLAYER_ICON_SCHEMA } from "./PLAYER_ICON_SCHEMA";

export const HISTORY_PLAYER_SCHEMA: v.GenericSchema<unknown, HistoryPlayerView> = v.object({
  account: ACCOUNT_ID_SCHEMA,
  username: v.string(),
  icon: PLAYER_ICON_SCHEMA,
});
