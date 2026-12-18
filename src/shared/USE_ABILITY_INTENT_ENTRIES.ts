import * as v from "valibot";
import { HEX_KEY_SCHEMA } from "./HEX_KEY_SCHEMA";
import { RESOURCES } from "./RESOURCES";

export const USE_ABILITY_INTENT_ENTRIES = {
  type: v.literal("use_ability"),
  tech: v.string(),
  unit: v.exactOptional(HEX_KEY_SCHEMA),
  at: v.exactOptional(HEX_KEY_SCHEMA),
  choice: v.exactOptional(v.string()),
  makeRoom: v.exactOptional(v.picklist(RESOURCES)),
};
