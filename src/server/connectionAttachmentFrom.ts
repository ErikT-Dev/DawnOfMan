import * as v from "valibot";
import { CONNECTION_ATTACHMENT_SCHEMA } from "./CONNECTION_ATTACHMENT_SCHEMA";
import type { ConnectionAttachment } from "./ConnectionAttachment";
import { ROOM_CONNECTION_HEADERS } from "./ROOM_CONNECTION_HEADERS";

export function connectionAttachmentFrom(request: Request): ConnectionAttachment | null {
  const attachment = v.safeParse(CONNECTION_ATTACHMENT_SCHEMA, {
    account: request.headers.get(ROOM_CONNECTION_HEADERS.account),
    token: request.headers.get(ROOM_CONNECTION_HEADERS.token),
  });
  return attachment.success ? attachment.output : null;
}
