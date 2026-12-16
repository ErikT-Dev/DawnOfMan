import * as v from "valibot";
import { DOMESTICATIONS } from "./DOMESTICATIONS";
import { HEX_KEY_SCHEMA } from "./HEX_KEY_SCHEMA";

export const DOMESTICATE_INTENT_ENTRIES = {
  type: v.literal("domesticate"),
  kind: v.picklist(DOMESTICATIONS),
  unit: HEX_KEY_SCHEMA,
  at: HEX_KEY_SCHEMA,
};
