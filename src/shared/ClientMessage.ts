import type { ActionMessage } from "./ActionMessage";
import type { ChatRequest } from "./ChatRequest";
import type { RematchMessage } from "./RematchMessage";
import type { ResyncMessage } from "./ResyncMessage";

export type ClientMessage = ActionMessage | ChatRequest | RematchMessage | ResyncMessage;
