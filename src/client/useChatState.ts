import { useSyncExternalStore } from "react";
import type { ChatState } from "./ChatState";
import type { ChatStore } from "./ChatStore";

export function useChatState(chat: ChatStore): ChatState {
  return useSyncExternalStore(chat.subscribe, chat.getState);
}
