import * as v from "valibot";

export const CARD_NUMBER_SCHEMA = v.pipe(v.number(), v.integer(), v.minValue(1));
