import * as v from "valibot";

export const HEX_COLOR_ENTRY = v.pipe(v.string(), v.regex(/^#[0-9a-f]{6}$/u));
