import * as v from "valibot";
import { HEX_KEY_SCHEMA } from "./HEX_KEY_SCHEMA";

export const EXHAUST_INTENT_ENTRIES = {
  type: v.literal("exhaust"),
  at: HEX_KEY_SCHEMA,
};
