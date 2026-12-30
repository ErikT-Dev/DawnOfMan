import * as v from "valibot";
import { HEX_EFFECT_SCHEMA } from "./HEX_EFFECT_SCHEMA";
import { HEX_KEY_SCHEMA } from "./HEX_KEY_SCHEMA";
import { REFUSAL_REASONS } from "./REFUSAL_REASONS";
import { SETTLEMENT_LEVELS } from "./SETTLEMENT_LEVELS";
import { UNIT_ACTION_TYPES } from "./UNIT_ACTION_TYPES";

const ACTION_CHECK_SCHEMA = v.variant("kind", [
  v.object({ kind: v.literal("possible") }),
  v.object({ kind: v.literal("refused"), reason: v.picklist(REFUSAL_REASONS) }),
  v.object({ kind: v.literal("unpaid"), needs: HEX_EFFECT_SCHEMA }),
]);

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
});
