import * as v from "valibot";

export const ACCOUNT_ID_SCHEMA = v.pipe(v.string(), v.minLength(1), v.brand("AccountId"));
