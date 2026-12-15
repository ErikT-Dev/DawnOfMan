import * as v from "valibot";

export const DISCOVER_INTENT_ENTRIES = {
  type: v.literal("discover"),
  techs: v.array(v.string()),
  choices: v.exactOptional(v.record(v.string(), v.string())),
};
