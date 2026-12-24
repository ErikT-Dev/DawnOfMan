import type { GameHostEvent } from "../shared/GameHostEvent";

export type ChatEvent = Extract<
  GameHostEvent,
  { readonly type: "chat" | "chat_history" | "chat_sent" | "chat_refused" }
>;
