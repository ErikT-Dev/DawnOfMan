import type * as v from "valibot";
import type { GIVEN_SITE_SCHEMA } from "./GIVEN_SITE_SCHEMA.ts";

export type GivenAccount = v.InferOutput<typeof GIVEN_SITE_SCHEMA>["accounts"][number];
