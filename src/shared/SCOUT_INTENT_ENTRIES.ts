import * as v from "valibot";
import { HEX_KEY_SCHEMA } from "./HEX_KEY_SCHEMA";
import { MOST_SCOUTED_HEXES } from "./MOST_SCOUTED_HEXES";

export const SCOUT_INTENT_ENTRIES = {
  type: v.literal("scout"),
  unit: HEX_KEY_SCHEMA,
  reveal: v.pipe(v.array(HEX_KEY_SCHEMA), v.minLength(1), v.maxLength(MOST_SCOUTED_HEXES)),
  moveTo: v.exactOptional(HEX_KEY_SCHEMA),
};
