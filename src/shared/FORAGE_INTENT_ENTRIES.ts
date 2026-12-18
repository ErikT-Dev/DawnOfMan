import * as v from "valibot";
import { HEX_KEY_SCHEMA } from "./HEX_KEY_SCHEMA";
import { RESOURCES } from "./RESOURCES";

export const FORAGE_INTENT_ENTRIES = {
  type: v.literal("forage"),
  at: HEX_KEY_SCHEMA,
  makeRoom: v.exactOptional(v.picklist(RESOURCES)),
  choice: v.exactOptional(v.string()),
};
