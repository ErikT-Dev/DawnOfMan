import * as v from "valibot";

export const PIECE_ID_SCHEMA = v.pipe(v.number(), v.integer(), v.minValue(1));
