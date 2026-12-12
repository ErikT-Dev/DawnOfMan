import { parseTypedMessage } from "./parseTypedMessage";
import type { MessageRejection } from "./MessageRejection";
import type { Result } from "./Result";
import { SITE_REPLY_SCHEMA } from "./SITE_REPLY_SCHEMA";
import { SITE_REPLY_TYPES } from "./SITE_REPLY_TYPES";
import type { SiteReply } from "./SiteReply";

export function parseSiteReply(raw: string): Result<SiteReply, MessageRejection> {
  return parseTypedMessage(raw, { types: SITE_REPLY_TYPES, schema: SITE_REPLY_SCHEMA });
}
