import * as v from "valibot";

export const CHOOSE_LATER_INTENT_ENTRIES = {
  type: v.literal("choose_later"),
  tech: v.string(),
  choice: v.string(),
};
