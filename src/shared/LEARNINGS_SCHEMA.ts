import * as v from "valibot";
import { DOMESTICATIONS } from "./DOMESTICATIONS";
import { HEX_EFFECT_SCHEMA } from "./HEX_EFFECT_SCHEMA";
import { LAND_TYPES } from "./LAND_TYPES";
import { LASTING_CHANGES } from "./LASTING_CHANGES";
import { LOCKED_PARTS } from "./LOCKED_PARTS";
import { SPIRIT_GUIDANCES } from "./SPIRIT_GUIDANCES";
import { TRADITIONS } from "./TRADITIONS";

const COUNT_SCHEMA = v.pipe(v.number(), v.integer(), v.minValue(0));

const LEARNING_SOURCE_SCHEMA = v.variant("kind", [
  v.object({ kind: v.literal("tech"), tech: v.string() }),
  v.object({
    kind: v.literal("tradition"),
    tradition: v.picklist(TRADITIONS),
    times: COUNT_SCHEMA,
  }),
  v.object({ kind: v.literal("spirit_guidance"), guidance: v.picklist(SPIRIT_GUIDANCES) }),
  v.object({ kind: v.literal("age"), age: COUNT_SCHEMA }),
  v.object({ kind: v.literal("met_tribe") }),
  v.object({ kind: v.literal("domestication"), domestication: v.picklist(DOMESTICATIONS) }),
  v.object({ kind: v.literal("experience_box_ten"), times: COUNT_SCHEMA }),
]);

const LASTING_LEARNING_SCHEMA = v.variant("kind", [
  v.object({
    kind: v.literal("unlocked"),
    part: v.picklist(LOCKED_PARTS),
    from: LEARNING_SOURCE_SCHEMA,
  }),
  v.object({
    kind: v.literal("home_terrain"),
    terrain: v.picklist(LAND_TYPES),
    from: LEARNING_SOURCE_SCHEMA,
  }),
  v.object({ kind: v.literal("domestication"), domestication: v.picklist(DOMESTICATIONS) }),
  v.object({
    kind: v.literal("change"),
    change: v.picklist(LASTING_CHANGES),
    amount: v.pipe(v.number(), v.integer()),
    from: LEARNING_SOURCE_SCHEMA,
  }),
  v.object({
    kind: v.literal("free"),
    part: v.picklist(["hex exhaustion", "hex recovery"]),
    from: LEARNING_SOURCE_SCHEMA,
  }),
]);

export const LEARNINGS_SCHEMA = v.object({
  foraging: v.array(
    v.object({
      hexes: v.string(),
      connectedTo: v.nullable(v.string()),
      gain: HEX_EFFECT_SCHEMA,
      from: v.array(v.string()),
    }),
  ),
  bonuses: v.array(v.object({ text: v.string(), from: v.array(v.string()) })),
  lasting: v.array(LASTING_LEARNING_SCHEMA),
});
