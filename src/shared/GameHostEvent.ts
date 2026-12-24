import type { ActionId } from "./ActionId";
import type { ChatHistoryMessage } from "./ChatHistoryMessage";
import type { ChatMessage } from "./ChatMessage";
import type { ChatRefusedMessage } from "./ChatRefusedMessage";
import type { ChatSentMessage } from "./ChatSentMessage";
import type { ConnectionStatus } from "./ConnectionStatus";
import type { PlayerView } from "./PlayerView";
import type { ReasonCode } from "./ReasonCode";
import type { RoomView } from "./RoomView";

export type GameHostEvent =
  | { readonly type: "view"; readonly view: PlayerView; readonly serverTime: number }
  | { readonly type: "room"; readonly room: RoomView }
  | { readonly type: "accepted"; readonly actionId: ActionId }
  | { readonly type: "rejected"; readonly actionId: ActionId | null; readonly reason: ReasonCode }
  | ChatMessage
  | ChatHistoryMessage
  | ChatSentMessage
  | ChatRefusedMessage
  | { readonly type: "connection"; readonly status: ConnectionStatus }
  | { readonly type: "login_in_doubt" };
