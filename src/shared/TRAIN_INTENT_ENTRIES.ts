import * as v from "valibot";
import { HEX_KEY_SCHEMA } from "./HEX_KEY_SCHEMA";

export const TRAIN_INTENT_ENTRIES = {
  type: v.literal("train"),
  at: HEX_KEY_SCHEMA,
};
