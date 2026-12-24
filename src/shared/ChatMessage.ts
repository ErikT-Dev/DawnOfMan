import type { ChatMessageView } from "./ChatMessageView";

export type ChatMessage = {
  readonly type: "chat";
  readonly protocolVersion: number;
  readonly message: ChatMessageView;
};
