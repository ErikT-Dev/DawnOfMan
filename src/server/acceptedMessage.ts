import type { AcceptedMessage } from "../shared/AcceptedMessage";
import type { ActionId } from "../shared/ActionId";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";

export function acceptedMessage(actionId: ActionId): AcceptedMessage {
  return { type: "accepted", protocolVersion: PROTOCOL_VERSION, actionId };
}
