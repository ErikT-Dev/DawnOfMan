import type { ActionId } from "../shared/ActionId";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { ReasonCode } from "../shared/ReasonCode";
import type { RejectedMessage } from "../shared/RejectedMessage";

export function rejectedMessage(actionId: ActionId | null, reason: ReasonCode): RejectedMessage {
  return { type: "rejected", protocolVersion: PROTOCOL_VERSION, actionId, reason };
}
