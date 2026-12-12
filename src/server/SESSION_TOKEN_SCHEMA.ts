import * as v from "valibot";

export const SESSION_TOKEN_SCHEMA = v.pipe(v.string(), v.minLength(1), v.brand("SessionToken"));
