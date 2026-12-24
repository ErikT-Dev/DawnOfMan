import type { ChatRequest } from "../shared/ChatRequest";
import { parseClientMessage } from "../shared/parseClientMessage";
import type { RematchMessage } from "../shared/RematchMessage";
import type { SessionToken } from "../shared/SessionToken";

export function roomRequestIn(
  raw: string,
  token: SessionToken,
): ChatRequest | RematchMessage | null {
  const parsed = parseClientMessage(raw);
  if (!parsed.ok || parsed.value.token !== token) {
    return null;
  }
  const message = parsed.value;
  return message.type === "resync" || "stateVersion" in message ? null : message;
}
