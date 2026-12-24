import type { ActionId } from "./ActionId";
import type { ChatIntent } from "./ChatIntent";
import type { MessageEnvelope } from "./MessageEnvelope";

export type ChatRequest = ChatIntent & MessageEnvelope & { readonly actionId: ActionId };
