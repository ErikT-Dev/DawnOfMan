import * as v from "valibot";
import { HEX_KEY_SCHEMA } from "./HEX_KEY_SCHEMA";
import { SETTLEMENT_LEVELS } from "./SETTLEMENT_LEVELS";

export const REBUILD_INTENT_ENTRIES = {
  type: v.literal("rebuild"),
  at: HEX_KEY_SCHEMA,
  helper: HEX_KEY_SCHEMA,
  level: v.picklist(SETTLEMENT_LEVELS),
};
