import * as v from "valibot";

export const WAIT_STEP_SCHEMA = v.object({
  action: v.literal("wait"),
  seconds: v.pipe(v.number(), v.minValue(0)),
});
