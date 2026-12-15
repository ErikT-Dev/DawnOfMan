import * as v from "valibot";

export const PAY_INTENT_ENTRIES = {
  type: v.literal("pay"),
  tech: v.string(),
};
