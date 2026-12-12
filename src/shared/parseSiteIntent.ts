import { parseTypedMessage } from "./parseTypedMessage";
import type { MessageRejection } from "./MessageRejection";
import type { Result } from "./Result";
import { SITE_INTENT_SCHEMA } from "./SITE_INTENT_SCHEMA";
import { SITE_INTENT_TYPES } from "./SITE_INTENT_TYPES";
import type { SiteIntent } from "./SiteIntent";

export function parseSiteIntent(raw: string): Result<SiteIntent, MessageRejection> {
  return parseTypedMessage(raw, { types: SITE_INTENT_TYPES, schema: SITE_INTENT_SCHEMA });
}
