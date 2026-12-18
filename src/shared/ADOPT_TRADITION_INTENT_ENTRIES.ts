import * as v from "valibot";
import { HEX_KEY_SCHEMA } from "./HEX_KEY_SCHEMA";
import { TRADITIONS } from "./TRADITIONS";

export const ADOPT_TRADITION_INTENT_ENTRIES = {
  type: v.literal("adopt_tradition"),
  tradition: v.picklist(TRADITIONS),
  at: v.exactOptional(HEX_KEY_SCHEMA),
};
