import * as v from "valibot";
import { HEX_KEY_SCHEMA } from "./HEX_KEY_SCHEMA";

export const LOSE_UNIT_INTENT_ENTRIES = {
  type: v.literal("lose_unit"),
  at: HEX_KEY_SCHEMA,
};
