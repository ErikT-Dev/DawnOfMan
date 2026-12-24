import type { ChatMessageView } from "../shared/ChatMessageView";

export function latestOwnMessageId(
  messages: ReadonlyArray<ChatMessageView>,
  ownChatId: number | null,
): number {
  return messages.filter(({ from }) => from === ownChatId).at(-1)?.id ?? 0;
}
