import * as v from "valibot";
import { CONNECTION_ATTACHMENT_SCHEMA } from "./CONNECTION_ATTACHMENT_SCHEMA";
import type { ConnectionAttachment } from "./ConnectionAttachment";

export function attachmentOf(connection: WebSocket): ConnectionAttachment {
  const attachment: unknown = connection.deserializeAttachment();
  return v.parse(CONNECTION_ATTACHMENT_SCHEMA, attachment);
}
