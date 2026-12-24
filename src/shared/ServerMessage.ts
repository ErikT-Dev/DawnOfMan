import type { AcceptedMessage } from "./AcceptedMessage";
import type { ChatHistoryMessage } from "./ChatHistoryMessage";
import type { ChatMessage } from "./ChatMessage";
import type { ChatRefusedMessage } from "./ChatRefusedMessage";
import type { ChatSentMessage } from "./ChatSentMessage";
import type { RejectedMessage } from "./RejectedMessage";
import type { RoomViewMessage } from "./RoomViewMessage";
import type { ViewMessage } from "./ViewMessage";

export type ServerMessage =
  | ViewMessage
  | RoomViewMessage
  | AcceptedMessage
  | RejectedMessage
  | ChatMessage
  | ChatHistoryMessage
  | ChatSentMessage
  | ChatRefusedMessage;
