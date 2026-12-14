import * as v from "valibot";
import { HEX_KEY_SCHEMA } from "./HEX_KEY_SCHEMA";

export const CREATE_INTENT_ENTRIES = {
  type: v.literal("create"),
  parents: v.strictTuple([HEX_KEY_SCHEMA, HEX_KEY_SCHEMA]),
  at: HEX_KEY_SCHEMA,
};
