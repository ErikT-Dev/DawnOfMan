import type { ActionId } from "../shared/ActionId";
import type { ChatMessageView } from "../shared/ChatMessageView";
import type { ShownChatRefusal } from "./ShownChatRefusal";

export type ChatState = {
  readonly messages: ReadonlyArray<ChatMessageView> | null;
  readonly muted: ReadonlyArray<number>;
  readonly draft: string;
  readonly sending: ActionId | null;
  readonly muting: ReadonlyArray<ActionId>;
  readonly refusal: ShownChatRefusal | null;
  readonly newestArrival: ChatMessageView | null;
  readonly readUpTo: number;
  readonly isConnected: boolean;
};
