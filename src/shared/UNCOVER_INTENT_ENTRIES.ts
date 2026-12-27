import * as v from "valibot";
import { HEX_KEY_SCHEMA } from "./HEX_KEY_SCHEMA";

export const UNCOVER_INTENT_ENTRIES = {
  type: v.literal("uncover"),
  at: HEX_KEY_SCHEMA,
};
