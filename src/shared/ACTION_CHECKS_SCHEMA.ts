import * as v from "valibot";
import { CARD_NUMBER_SCHEMA } from "./CARD_NUMBER_SCHEMA";
import { EXPERIENCE_BOXES } from "./EXPERIENCE_BOXES";
import { HEX_EFFECT_NAMES } from "./HEX_EFFECT_NAMES";
import { HEX_KEY_SCHEMA } from "./HEX_KEY_SCHEMA";
import { REFUSAL_REASONS } from "./REFUSAL_REASONS";
import { SEATS } from "./SEATS";
import { SETTLEMENT_LEVELS } from "./SETTLEMENT_LEVELS";
import { SPIRIT_GUIDANCES } from "./SPIRIT_GUIDANCES";
import { TRADITIONS } from "./TRADITIONS";
import { UNIT_ACTION_TYPES } from "./UNIT_ACTION_TYPES";

const PRICE_NEEDED_SCHEMA = v.record(
  v.picklist([...HEX_EFFECT_NAMES, "Experience"]),
  v.pipe(v.number(), v.integer(), v.minValue(1)),
);

const ACTION_CHECK_SCHEMA = v.variant("kind", [
  v.object({ kind: v.literal("possible") }),
  v.object({ kind: v.literal("refused"), reason: v.picklist(REFUSAL_REASONS) }),
  v.object({ kind: v.literal("unpaid"), needs: PRICE_NEEDED_SCHEMA }),
]);

const CARD_CHECKS_SCHEMA = v.array(
  v.object({ card: CARD_NUMBER_SCHEMA, check: ACTION_CHECK_SCHEMA }),
);

export const ACTION_CHECKS_SCHEMA = v.object({
  units: v.array(
    v.object({
      unit: HEX_KEY_SCHEMA,
      canAct: v.boolean(),
      actions: v.array(
        v.variant("action", [
          v.object({ action: v.picklist(UNIT_ACTION_TYPES), check: ACTION_CHECK_SCHEMA }),
          v.object({
            action: v.literal("rebuild"),
            level: v.nullable(v.picklist(SETTLEMENT_LEVELS)),
            check: ACTION_CHECK_SCHEMA,
          }),
        ]),
      ),
    }),
  ),
  exhaust: ACTION_CHECK_SCHEMA,
  recover: ACTION_CHECK_SCHEMA,
  endTurn: ACTION_CHECK_SCHEMA,
  undo: ACTION_CHECK_SCHEMA,
  takeCards: CARD_CHECKS_SCHEMA,
  stealCards: CARD_CHECKS_SCHEMA,
  discover: ACTION_CHECK_SCHEMA,
  master: ACTION_CHECK_SCHEMA,
  traditions: v.array(v.object({ tradition: v.picklist(TRADITIONS), check: ACTION_CHECK_SCHEMA })),
  spiritGuidances: v.array(
    v.object({ number: v.picklist(SPIRIT_GUIDANCES), check: ACTION_CHECK_SCHEMA }),
  ),
  influenceToCraft: ACTION_CHECK_SCHEMA,
  experienceBoxes: v.array(
    v.object({ box: v.picklist(EXPERIENCE_BOXES), check: ACTION_CHECK_SCHEMA }),
  ),
  clearMarks: ACTION_CHECK_SCHEMA,
  trades: v.array(
    v.object({
      with: v.picklist(SEATS),
      checksByResourcesTaken: v.pipe(v.array(ACTION_CHECK_SCHEMA), v.minLength(1)),
    }),
  ),
  abilities: v.array(
    v.object({
      kind: v.picklist(["ability", "tap", "draw", "settlement_hex", "purchase", "later_choice"]),
      tech: v.string(),
      check: ACTION_CHECK_SCHEMA,
    }),
  ),
});
