import * as v from "valibot";
import type { Tribe } from "../rules/Tribe";
import { HEX_KEY_SCHEMA } from "../shared/HEX_KEY_SCHEMA";
import { TRIBE_VIEW_ENTRIES } from "../shared/TRIBE_VIEW_ENTRIES";
import { UNIT_KINDS } from "../shared/UNIT_KINDS";

const COUNT_SCHEMA = v.pipe(v.number(), v.integer(), v.minValue(0));

const PIECE_ID_SCHEMA = v.pipe(v.number(), v.integer(), v.minValue(1));

const PIECE_ENTRIES = {
  units: v.array(v.object({ ...TRIBE_VIEW_ENTRIES.units.item.entries, id: PIECE_ID_SCHEMA })),
  settlements: v.array(
    v.object({ ...TRIBE_VIEW_ENTRIES.settlements.item.entries, id: PIECE_ID_SCHEMA }),
  ),
};

const DEPARTURE_SCHEMA = v.object({
  round: COUNT_SCHEMA,
  leftAt: COUNT_SCHEMA,
  ...PIECE_ENTRIES,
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
    "upkeep",
    "endOfTurnLoss",
    "holdingPlaces",
    "abilities",
    "tradeResources",
    "masterTargets",
    "isAway",
    "hasLeft",
  ]).entries,
  ...PIECE_ENTRIES,
  pieceOrder: v.array(PIECE_ID_SCHEMA),
  nextPieceId: PIECE_ID_SCHEMA,
  boxTenUses: COUNT_SCHEMA,
  turnMoves: v.array(
    v.object({ kind: v.picklist(UNIT_KINDS), from: HEX_KEY_SCHEMA, to: HEX_KEY_SCHEMA }),
  ),
  turnHunts: COUNT_SCHEMA,
  freeMovesUsed: COUNT_SCHEMA,
  timeBankMs: COUNT_SCHEMA,
  departure: v.optional(v.nullable(DEPARTURE_SCHEMA), null),
});
