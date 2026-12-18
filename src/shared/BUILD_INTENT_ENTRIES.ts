import * as v from "valibot";
import { HEX_KEY_SCHEMA } from "./HEX_KEY_SCHEMA";

export const BUILD_INTENT_ENTRIES = {
  type: v.picklist(["build", "upgrade"]),
  at: HEX_KEY_SCHEMA,
  helper: HEX_KEY_SCHEMA,
};
