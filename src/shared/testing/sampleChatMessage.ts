import type { ChatMessageView } from "../ChatMessageView";
import { accountIdFor } from "./accountIdFor";

export function sampleChatMessage(text: string): ChatMessageView {
  return { id: 1, from: 1, account: accountIdFor("Ann"), username: "Ann", text, sentAt: 0 };
}
