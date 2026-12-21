import * as v from "valibot";
import { HEX_EFFECT_NAMES } from "./HEX_EFFECT_NAMES";

export const HEX_EFFECT_SCHEMA = v.record(
  v.picklist(HEX_EFFECT_NAMES),
  v.pipe(v.number(), v.integer()),
);
