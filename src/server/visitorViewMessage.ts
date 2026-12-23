import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { VisitorViewMessage } from "../shared/VisitorViewMessage";
import { suggestUsername } from "./suggestUsername";

export async function visitorViewMessage(db: D1Database): Promise<VisitorViewMessage> {
  return {
    type: "visitor_view",
    protocolVersion: PROTOCOL_VERSION,
    suggestedUsername: await suggestUsername(db),
  };
}
