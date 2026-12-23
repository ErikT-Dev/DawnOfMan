import type { AcceptedMessage } from "./AcceptedMessage";
import type { RejectedMessage } from "./RejectedMessage";
import type { RoomViewMessage } from "./RoomViewMessage";
import type { ViewMessage } from "./ViewMessage";

export type ServerMessage = ViewMessage | RoomViewMessage | AcceptedMessage | RejectedMessage;
