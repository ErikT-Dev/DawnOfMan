import type { ChatMessageView } from "../shared/ChatMessageView";
import type { ChatEvent } from "./ChatEvent";
import type { ChatState } from "./ChatState";

function withMessage(
  messages: ChatState["messages"],
  message: ChatMessageView,
): ReadonlyArray<ChatMessageView> {
  const known = messages ?? [];
  return known.some(({ id }) => id === message.id) ? known : [...known, message];
}

export function chatStateAfter(state: ChatState, event: ChatEvent, browserTime: number): ChatState {
  switch (event.type) {
    case "chat_history":
      return { ...state, messages: event.messages, muted: event.muted };
    case "chat":
      return {
        ...state,
        messages: withMessage(state.messages, event.message),
        newestArrival: event.message,
      };
    case "chat_sent": {
      const messages = withMessage(state.messages, event.message);
      return event.actionId === state.sending
        ? { ...state, messages, sending: null, draft: "", refusal: null }
        : { ...state, messages };
    }
    case "chat_refused":
      return event.actionId === state.sending
        ? {
            ...state,
            sending: null,
            refusal: {
              reason: event.reason,
              canSendAgainAt:
                event.canSendAgainAfterMs === null ? null : browserTime + event.canSendAgainAfterMs,
            },
          }
        : state;
    default: {
      const unhandled: never = event;
      throw new Error(`Unhandled chat event ${JSON.stringify(unhandled)}`);
    }
  }
}
