import * as v from "valibot";
import { SEATS } from "../../src/shared/SEATS.ts";

export const GIVEN_LEFT_SCHEMA = v.pipe(
  v.object({
    tribes: v.optional(v.record(v.string(), v.object({ left: v.optional(v.boolean(), false) })), {}),
  }),
  v.transform(({ tribes }) => ({
    left: SEATS.filter((seat) => tribes[String(seat)]?.left === true),
  })),
);
