import type { ActionId } from "./ActionId";
import type { ChatRefusal } from "./ChatRefusal";

export type ChatRefusedMessage = {
  readonly type: "chat_refused";
  readonly protocolVersion: number;
  readonly actionId: ActionId;
  readonly reason: ChatRefusal;
  readonly canSendAgainAfterMs: number | null;
};
