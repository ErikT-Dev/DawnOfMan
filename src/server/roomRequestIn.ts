import { parseClientMessage } from "../shared/parseClientMessage";
import type { SessionToken } from "../shared/SessionToken";
import type { RoomRequest } from "./RoomRequest";

export function roomRequestIn(raw: string, token: SessionToken): RoomRequest | null {
  const parsed = parseClientMessage(raw);
  if (!parsed.ok || parsed.value.token !== token) {
    return null;
  }
  const message = parsed.value;
  return message.type === "resync" || "stateVersion" in message ? null : message;
}
