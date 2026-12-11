import * as v from "valibot";

export const ACTION_ID_SCHEMA = v.pipe(v.string(), v.minLength(1), v.brand("ActionId"));
