import * as v from "valibot";

const COUNT_SCHEMA = v.pipe(v.number(), v.integer(), v.minValue(0));

export const TRADITIONS_SCHEMA = v.object({
  "Choose home terrain": COUNT_SCHEMA,
  "Better storage": COUNT_SCHEMA,
  "More resources": COUNT_SCHEMA,
  "Healthier life": COUNT_SCHEMA,
  "Trade range": COUNT_SCHEMA,
  "Free exhaustion": COUNT_SCHEMA,
  "Free recovery": COUNT_SCHEMA,
});
