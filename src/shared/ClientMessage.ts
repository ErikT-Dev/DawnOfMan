import type { ActionMessage } from "./ActionMessage";
import type { RematchMessage } from "./RematchMessage";
import type { ResyncMessage } from "./ResyncMessage";
import type { SendChatMessage } from "./SendChatMessage";

export type ClientMessage = ActionMessage | RematchMessage | ResyncMessage | SendChatMessage;
