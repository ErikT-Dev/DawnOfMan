import * as v from "valibot";
import type { Tribe } from "../rules/Tribe";
import { HEX_KEY_SCHEMA } from "../shared/HEX_KEY_SCHEMA";
import { TRIBE_VIEW_ENTRIES } from "../shared/TRIBE_VIEW_ENTRIES";
import { UNIT_KINDS } from "../shared/UNIT_KINDS";

const COUNT_SCHEMA = v.pipe(v.number(), v.integer(), v.minValue(0));

const DEPARTURE_SCHEMA = v.object({
  round: COUNT_SCHEMA,
  leftAt: COUNT_SCHEMA,
  units: TRIBE_VIEW_ENTRIES.units,
  settlements: TRIBE_VIEW_ENTRIES.settlements,
  influenceCount: COUNT_SCHEMA,
  strength: COUNT_SCHEMA,
  age: COUNT_SCHEMA,
  completeCards: COUNT_SCHEMA,
});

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
    "hasLeft",
  ]).entries,
  boxTenUses: COUNT_SCHEMA,
  turnMoves: v.array(
    v.object({ kind: v.picklist(UNIT_KINDS), from: HEX_KEY_SCHEMA, to: HEX_KEY_SCHEMA }),
  ),
  turnHunts: COUNT_SCHEMA,
  freeMovesUsed: COUNT_SCHEMA,
  timeBankMs: COUNT_SCHEMA,
  departure: v.optional(v.nullable(DEPARTURE_SCHEMA), null),
});
