import { parseClientMessage } from "../shared/parseClientMessage";
import type { RematchMessage } from "../shared/RematchMessage";
import type { SessionToken } from "../shared/SessionToken";

export function rematchMessageIn(raw: string, token: SessionToken): RematchMessage | null {
  const parsed = parseClientMessage(raw);
  if (!parsed.ok || parsed.value.token !== token) {
    return null;
  }
  const message = parsed.value;
  return message.type === "ask_rematch" || message.type === "answer_rematch" ? message : null;
}
