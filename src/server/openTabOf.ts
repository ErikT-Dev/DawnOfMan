import * as v from "valibot";
import { PLAYER_ICON_SCHEMA } from "../shared/PLAYER_ICON_SCHEMA";
import { PLAYER_STATUSES } from "../shared/PLAYER_STATUSES";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import type { OpenTab } from "./OpenTab";
import { SESSION_TOKEN_SCHEMA } from "./SESSION_TOKEN_SCHEMA";

const OPEN_TAB_SCHEMA: v.GenericSchema<unknown, OpenTab> = v.object({
  token: v.nullable(SESSION_TOKEN_SCHEMA),
  player: v.nullable(
    v.object({
      account: ACCOUNT_ID_SCHEMA,
      shown: v.object({
        username: v.string(),
        icon: PLAYER_ICON_SCHEMA,
        status: v.picklist(PLAYER_STATUSES),
      }),
    }),
  ),
  hasMaintenancePass: v.optional(v.boolean(), false),
});

export function openTabOf(connection: WebSocket): OpenTab {
  const attachment: unknown = connection.deserializeAttachment();
  return v.parse(OPEN_TAB_SCHEMA, attachment);
}
