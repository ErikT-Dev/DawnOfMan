import * as v from "valibot";
import type { Tribe } from "../rules/Tribe";
import { HEX_KEY_SCHEMA } from "../shared/HEX_KEY_SCHEMA";
import { TRIBE_VIEW_ENTRIES } from "../shared/TRIBE_VIEW_ENTRIES";
import { UNIT_KINDS } from "../shared/UNIT_KINDS";

const COUNT_SCHEMA = v.pipe(v.number(), v.integer(), v.minValue(0));

export const TRIBE_SCHEMA: v.GenericSchema<unknown, Tribe> = v.object({
  ...v.omit(v.object(TRIBE_VIEW_ENTRIES), [
    "endPoints",
    "upkeepLevel",
    "upkeepCost",
    "holdingPlaces",
    "abilities",
    "tradeResources",
    "masterTargets",
    "isAway",
  ]).entries,
  boxTenUses: COUNT_SCHEMA,
  turnMoves: v.array(
    v.object({ kind: v.picklist(UNIT_KINDS), from: HEX_KEY_SCHEMA, to: HEX_KEY_SCHEMA }),
  ),
  turnHunts: COUNT_SCHEMA,
  freeMovesUsed: COUNT_SCHEMA,
  timeBankMs: COUNT_SCHEMA,
});
