import { parseTypedMessage } from "./parseTypedMessage";
import type { Result } from "./Result";
import { SITE_INTENT_SCHEMA } from "./SITE_INTENT_SCHEMA";
import { SITE_INTENT_TYPES } from "./SITE_INTENT_TYPES";
import type { SiteIntent } from "./SiteIntent";

type SiteIntentRejection = "malformed_message" | "unknown_action" | "wrong_protocol_version";

export function parseSiteIntent(raw: string): Result<SiteIntent, SiteIntentRejection> {
  return parseTypedMessage(raw, { types: SITE_INTENT_TYPES, schema: SITE_INTENT_SCHEMA });
}
