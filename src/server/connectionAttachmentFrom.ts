import * as v from "valibot";
import { CONNECTION_ATTACHMENT_SCHEMA } from "./CONNECTION_ATTACHMENT_SCHEMA";
import type { ConnectionAttachment } from "./ConnectionAttachment";
import { MAINTENANCE_PASS_HEADER } from "./MAINTENANCE_PASS_HEADER";
import { ROOM_CONNECTION_HEADERS } from "./ROOM_CONNECTION_HEADERS";

export function connectionAttachmentFrom(request: Request): ConnectionAttachment | null {
  const attachment = v.safeParse(CONNECTION_ATTACHMENT_SCHEMA, {
    account: request.headers.get(ROOM_CONNECTION_HEADERS.account),
    token: request.headers.get(ROOM_CONNECTION_HEADERS.token),
    hasMaintenancePass: request.headers.get(MAINTENANCE_PASS_HEADER) === "true",
  });
  return attachment.success ? attachment.output : null;
}
