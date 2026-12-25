import * as v from "valibot";
import { PLAYER_ICON_SCHEMA } from "../shared/PLAYER_ICON_SCHEMA";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import { readStoredJson } from "./readStoredJson";
import type { StoredAccount } from "./StoredAccount";

export const ACCOUNT_ROW_SCHEMA: v.GenericSchema<unknown, StoredAccount> = v.object({
  id: ACCOUNT_ID_SCHEMA,
  username: v.string(),
  icon: v.pipe(
    v.string(),
    v.transform((icon) => readStoredJson(icon, PLAYER_ICON_SCHEMA)),
  ),
  isRegistered: v.pipe(
    v.number(),
    v.transform((registered) => registered === 1),
  ),
  roomId: v.nullable(v.string()),
});
