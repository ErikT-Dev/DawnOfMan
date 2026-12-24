import type { ChatMessageView } from "./ChatMessageView";

export type ChatHistoryMessage = {
  readonly type: "chat_history";
  readonly protocolVersion: number;
  readonly messages: ReadonlyArray<ChatMessageView>;
  readonly muted: ReadonlyArray<number>;
};
