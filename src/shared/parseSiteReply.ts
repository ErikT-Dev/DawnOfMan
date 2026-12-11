import { parseTypedMessage } from "./parseTypedMessage";
import type { Result } from "./Result";
import { SITE_REPLY_SCHEMA } from "./SITE_REPLY_SCHEMA";
import { SITE_REPLY_TYPES } from "./SITE_REPLY_TYPES";
import type { SiteReply } from "./SiteReply";

type SiteReplyRejection = "malformed_message" | "unknown_action" | "wrong_protocol_version";

export function parseSiteReply(raw: string): Result<SiteReply, SiteReplyRejection> {
  return parseTypedMessage(raw, { types: SITE_REPLY_TYPES, schema: SITE_REPLY_SCHEMA });
}
