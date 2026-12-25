import type * as v from "valibot";
import type { PLAYED_SITE_SCENARIO_SCHEMA } from "./PLAYED_SITE_SCENARIO_SCHEMA.ts";

export type PlayedSiteScenario = v.InferOutput<typeof PLAYED_SITE_SCENARIO_SCHEMA>;
