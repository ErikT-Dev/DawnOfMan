import type { ChatMessageView } from "../../shared/ChatMessageView";

const SENDERS = ["Ann", "Bob", "Cid"] as const;

export function chatMessageOf(
  id: number,
  username: (typeof SENDERS)[number],
  text: string,
): ChatMessageView {
  return { id, from: SENDERS.indexOf(username) + 1, username, text, sentAt: 1000 * id };
}
