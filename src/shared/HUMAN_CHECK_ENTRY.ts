import * as v from "valibot";

const LONGEST_HUMAN_CHECK_TOKEN = 2048;

export const HUMAN_CHECK_ENTRY = v.exactOptional(
  v.pipe(v.string(), v.maxLength(LONGEST_HUMAN_CHECK_TOKEN)),
);
