import type { AcceptedMessage } from "./AcceptedMessage";
import type { RejectedMessage } from "./RejectedMessage";
import type { ViewMessage } from "./ViewMessage";

export type ServerMessage = ViewMessage | AcceptedMessage | RejectedMessage;
