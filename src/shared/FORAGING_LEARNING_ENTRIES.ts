import * as v from "valibot";
import { HEX_EFFECT_SCHEMA } from "./HEX_EFFECT_SCHEMA";

export const FORAGING_LEARNING_ENTRIES = {
  hexes: v.string(),
  connectedTo: v.nullable(v.string()),
  gain: HEX_EFFECT_SCHEMA,
  from: v.array(v.string()),
} as const;
