import * as v from "valibot";
import { HEX_KEY_SCHEMA } from "./HEX_KEY_SCHEMA";

export const FINISH_SCOUTING_INTENT_ENTRIES = {
  type: v.literal("finish_scouting"),
  moveTo: v.exactOptional(HEX_KEY_SCHEMA),
};
