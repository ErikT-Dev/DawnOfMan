import type * as v from "valibot";
import type { SITE_STEP_SCHEMA } from "./SITE_STEP_SCHEMA.ts";

export type SiteStep = v.InferOutput<typeof SITE_STEP_SCHEMA>;
