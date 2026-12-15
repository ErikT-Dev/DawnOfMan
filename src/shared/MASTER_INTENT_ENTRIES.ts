import * as v from "valibot";
import { MASTER_TARGET_SCHEMA } from "./MASTER_TARGET_SCHEMA";

export const MASTER_INTENT_ENTRIES = {
  type: v.literal("master"),
  target: MASTER_TARGET_SCHEMA,
};
