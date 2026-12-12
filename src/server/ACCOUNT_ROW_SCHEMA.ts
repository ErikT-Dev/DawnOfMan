import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "./ACCOUNT_ID_SCHEMA";
import type { StoredAccount } from "./StoredAccount";

export const ACCOUNT_ROW_SCHEMA: v.GenericSchema<unknown, StoredAccount> = v.object({
  id: ACCOUNT_ID_SCHEMA,
  username: v.string(),
  isRegistered: v.pipe(
    v.number(),
    v.transform((registered) => registered === 1),
  ),
  roomId: v.nullable(v.string()),
});
