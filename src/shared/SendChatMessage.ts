import type { MessageEnvelope } from "./MessageEnvelope";

export type SendChatMessage = MessageEnvelope & {
  readonly type: "send_chat";
  readonly text: string;
};
