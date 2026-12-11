import type * as v from "valibot";
import type { SITE_REPLY_SCHEMA } from "./SITE_REPLY_SCHEMA.ts";

export type SiteReply = v.InferOutput<typeof SITE_REPLY_SCHEMA>;
