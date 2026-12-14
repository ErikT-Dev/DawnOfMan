import * as v from "valibot";
import { HEX_KEY_SCHEMA } from "./HEX_KEY_SCHEMA";

export const HUNT_INTENT_ENTRIES = {
  type: v.literal("hunt"),
  at: HEX_KEY_SCHEMA,
};
