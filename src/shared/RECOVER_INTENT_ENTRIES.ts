import * as v from "valibot";
import { HEX_KEY_SCHEMA } from "./HEX_KEY_SCHEMA";

export const RECOVER_INTENT_ENTRIES = {
  type: v.literal("recover"),
  at: HEX_KEY_SCHEMA,
};
