import * as v from "valibot";

const USES_LEFT_SCHEMA = v.pipe(v.number(), v.integer(), v.minValue(0));

export const ABILITY_VIEW_SCHEMA = v.variant("kind", [
  v.object({
    kind: v.literal("ability"),
    tech: v.string(),
    text: v.string(),
    choices: v.array(v.string()),
    usesLeft: USES_LEFT_SCHEMA,
  }),
  v.object({
    kind: v.literal("tap"),
    tech: v.string(),
    text: v.string(),
    unit: v.picklist(["Human", "Warrior"]),
  }),
  v.object({
    kind: v.literal("draw"),
    tech: v.string(),
    text: v.string(),
    usesLeft: USES_LEFT_SCHEMA,
  }),
  v.object({
    kind: v.literal("settlement_hex"),
    tech: v.string(),
    text: v.string(),
    usesLeft: USES_LEFT_SCHEMA,
  }),
  v.object({
    kind: v.literal("purchase"),
    tech: v.string(),
    text: v.string(),
    usesLeft: USES_LEFT_SCHEMA,
  }),
  v.object({ kind: v.literal("later_choice"), tech: v.string(), text: v.string() }),
]);
