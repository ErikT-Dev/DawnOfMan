import { PROTOCOL_VERSION } from "../../shared/PROTOCOL_VERSION";

export function rejectedReply(reason: string): unknown {
  return { type: "rejected", protocolVersion: PROTOCOL_VERSION, actionId: null, reason };
}
