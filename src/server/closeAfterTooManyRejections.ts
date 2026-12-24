import { TOO_MANY_REJECTIONS_CODE } from "../shared/TOO_MANY_REJECTIONS_CODE";
import { attachmentOf } from "./attachmentOf";
import type { ConnectionAttachment } from "./ConnectionAttachment";

const MOST_REJECTIONS = 30;
const WITHIN_MS = 60_000;

export function closeAfterTooManyRejections(connection: WebSocket, now: number): boolean {
  const attachment = attachmentOf(connection);
  const recent = attachment.rejectedAt.filter((rejectedAt) => now - rejectedAt < WITHIN_MS);
  const withThisOne: ConnectionAttachment = { ...attachment, rejectedAt: [...recent, now] };
  connection.serializeAttachment(withThisOne);
  const isTooMany = withThisOne.rejectedAt.length >= MOST_REJECTIONS;
  if (isTooMany) {
    connection.close(TOO_MANY_REJECTIONS_CODE, "too_many_rejections");
  }
  return isTooMany;
}
