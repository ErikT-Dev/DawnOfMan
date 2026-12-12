import * as v from "valibot";

export const PHASE_STATISTICS_SCHEMA = v.array(
  v.object({
    phase: v.string(),
    name: v.string(),
    activeMinutes: v.number(),
    helpers: v.number(),
    tokens: v.number(),
    cacheReadTokens: v.number(),
    outputTokens: v.number(),
    tokensByModel: v.record(v.string(), v.number()),
    lastActivity: v.number(),
    weeklyUsageAtStart: v.nullable(v.number()),
    weeklyUsageAtEnd: v.nullable(v.number()),
  }),
);
