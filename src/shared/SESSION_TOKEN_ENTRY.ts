import * as v from "valibot";

export const SESSION_TOKEN_ENTRY = v.pipe(v.string(), v.minLength(1), v.brand("SessionToken"));
