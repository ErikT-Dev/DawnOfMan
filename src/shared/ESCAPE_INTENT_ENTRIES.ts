import * as v from "valibot";
import { ESCAPE_PATH_SCHEMA } from "./ESCAPE_PATH_SCHEMA";

export const ESCAPE_INTENT_ENTRIES = {
  type: v.literal("escape"),
  path: ESCAPE_PATH_SCHEMA,
};
