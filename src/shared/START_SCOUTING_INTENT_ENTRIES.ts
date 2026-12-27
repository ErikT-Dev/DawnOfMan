import * as v from "valibot";
import { HEX_KEY_SCHEMA } from "./HEX_KEY_SCHEMA";

export const START_SCOUTING_INTENT_ENTRIES = {
  type: v.literal("start_scouting"),
  unit: HEX_KEY_SCHEMA,
  at: HEX_KEY_SCHEMA,
};
