import { parseClientMessage } from "../shared/parseClientMessage";
import type { RejectedMessage } from "../shared/RejectedMessage";
import type { SessionToken } from "../shared/SessionToken";
import { rejectedMessage } from "./rejectedMessage";

export function handleWaitingRoomMessage(
  raw: string,
  token: SessionToken,
): RejectedMessage | "resync" {
  const parsed = parseClientMessage(raw);
  if (!parsed.ok) {
    return rejectedMessage(null, parsed.error);
  }
  const message = parsed.value;
  const actionId = "actionId" in message ? message.actionId : null;
  if (message.token !== token) {
    return rejectedMessage(actionId, "invalid_token");
  }
  return message.type === "resync" ? "resync" : rejectedMessage(actionId, "unknown_action");
}
