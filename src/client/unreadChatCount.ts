import type { ChatState } from "./ChatState";
import { latestOwnMessageId } from "./latestOwnMessageId";

export function unreadChatCount(
  { messages, readUpTo }: Pick<ChatState, "messages" | "readUpTo">,
  ownChatId: number | null,
): number {
  const known = messages ?? [];
  const seenUpTo = Math.max(readUpTo, latestOwnMessageId(known, ownChatId));
  return known.filter(({ id }) => id > seenUpTo).length;
}
