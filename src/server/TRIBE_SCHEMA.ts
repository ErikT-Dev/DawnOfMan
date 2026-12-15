import * as v from "valibot";
import type { Tribe } from "../rules/Tribe";
import { TRIBE_VIEW_ENTRIES } from "../shared/TRIBE_VIEW_ENTRIES";

const COUNT_SCHEMA = v.pipe(v.number(), v.integer(), v.minValue(0));

export const TRIBE_SCHEMA: v.GenericSchema<unknown, Tribe> = v.object({
  ...v.omit(v.object(TRIBE_VIEW_ENTRIES), ["upkeepLevel", "upkeepCost", "holdingPlaces"]).entries,
  boxTenUses: COUNT_SCHEMA,
});
