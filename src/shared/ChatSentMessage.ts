import type { ActionId } from "./ActionId";
import type { ChatMessageView } from "./ChatMessageView";

export type ChatSentMessage = {
  readonly type: "chat_sent";
  readonly protocolVersion: number;
  readonly actionId: ActionId;
  readonly message: ChatMessageView;
};
