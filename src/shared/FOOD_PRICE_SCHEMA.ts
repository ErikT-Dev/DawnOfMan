import * as v from "valibot";
import { HEX_KEY_SCHEMA } from "./HEX_KEY_SCHEMA";
import { SPIRIT_GUIDANCES } from "./SPIRIT_GUIDANCES";

const COUNT_SCHEMA = v.pipe(v.number(), v.integer(), v.minValue(0));

export const FOOD_PRICE_SCHEMA = v.object({
  action: v.variant("type", [
    v.object({ type: v.literal("scout") }),
    v.object({ type: v.literal("forage"), at: HEX_KEY_SCHEMA }),
    v.object({
      type: v.literal("receive_spirit_guidance"),
      number: v.picklist(SPIRIT_GUIDANCES),
    }),
    v.object({ type: v.literal("use_ability"), tech: v.string() }),
  ]),
  food: COUNT_SCHEMA,
  health: COUNT_SCHEMA,
  missingFood: COUNT_SCHEMA,
});
