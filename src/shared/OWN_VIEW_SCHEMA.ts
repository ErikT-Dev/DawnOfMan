import * as v from "valibot";
import { ACTION_CHECKS_SCHEMA } from "./ACTION_CHECKS_SCHEMA";
import { CARD_NUMBER_SCHEMA } from "./CARD_NUMBER_SCHEMA";
import { CLOSED_TILE_REASONS } from "./CLOSED_TILE_REASONS";
import { EVENT_HINTS_SCHEMA } from "./EVENT_HINTS_SCHEMA";
import { EXPERIENCE_BOXES } from "./EXPERIENCE_BOXES";
import { FOOD_PRICE_SCHEMA } from "./FOOD_PRICE_SCHEMA";
import { HEX_EFFECT_SCHEMA } from "./HEX_EFFECT_SCHEMA";
import { HEX_KEY_SCHEMA } from "./HEX_KEY_SCHEMA";
import { LEARNINGS_SCHEMA } from "./LEARNINGS_SCHEMA";
import { OWN_PIECE_SCHEMA } from "./OWN_PIECE_SCHEMA";
import { TILE_CHOICES_SCHEMA } from "./TILE_CHOICES_SCHEMA";

const COUNT_SCHEMA = v.pipe(v.number(), v.integer(), v.minValue(0));

export const OWN_VIEW_SCHEMA = v.object({
  hexes: v.array(
    v.object({
      at: HEX_KEY_SCHEMA,
      effect: HEX_EFFECT_SCHEMA,
      hasFoodTypeTech: v.boolean(),
    }),
  ),
  pieces: v.array(OWN_PIECE_SCHEMA),
  learnings: LEARNINGS_SCHEMA,
  stealPrices: v.array(v.object({ card: CARD_NUMBER_SCHEMA, influence: COUNT_SCHEMA })),
  foodPrices: v.array(FOOD_PRICE_SCHEMA),
  boardActions: v.object({
    boxes: v.array(v.picklist(EXPERIENCE_BOXES)),
    clearMarks: v.boolean(),
    influenceToCraft: v.boolean(),
  }),
  tileBonuses: v.array(
    v.object({
      hexes: v.string(),
      connectedTo: v.nullable(v.string()),
      gain: HEX_EFFECT_SCHEMA,
      at: v.array(HEX_KEY_SCHEMA),
      from: v.array(v.string()),
    }),
  ),
  tileChoices: TILE_CHOICES_SCHEMA,
  actionChecks: ACTION_CHECKS_SCHEMA,
  eventHints: EVENT_HINTS_SCHEMA,
  hexesPerScouting: COUNT_SCHEMA,
  scouting: v.nullable(
    v.object({
      unit: HEX_KEY_SCHEMA,
      opened: v.array(HEX_KEY_SCHEMA),
      canUncover: v.array(HEX_KEY_SCHEMA),
      canEnter: v.array(HEX_KEY_SCHEMA),
      cannotEnter: v.array(v.object({ at: HEX_KEY_SCHEMA, why: v.picklist(CLOSED_TILE_REASONS) })),
    }),
  ),
});
