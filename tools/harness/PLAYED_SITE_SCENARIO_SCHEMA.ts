import * as v from "valibot";

export const PLAYED_SITE_SCENARIO_SCHEMA = v.variant("kind", [
  v.object({ kind: v.literal("stopped"), message: v.string() }),
  v.object({
    kind: v.literal("finished"),
    answers: v.record(v.string(), v.unknown()),
    problems: v.array(v.string()),
  }),
]);
