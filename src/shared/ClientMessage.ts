import type { ActionMessage } from "./ActionMessage";
import type { ResyncMessage } from "./ResyncMessage";
import type { SendChatMessage } from "./SendChatMessage";

export type ClientMessage = ActionMessage | ResyncMessage | SendChatMessage;
