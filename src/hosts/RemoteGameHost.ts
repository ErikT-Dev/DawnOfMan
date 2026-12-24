import type { ActionId } from "../shared/ActionId";
import type { ActionMessage } from "../shared/ActionMessage";
import type { ChatIntent } from "../shared/ChatIntent";
import type { ClientMessage } from "../shared/ClientMessage";
import type { ConnectionStatus } from "../shared/ConnectionStatus";
import type { GameHost } from "../shared/GameHost";
import type { GameHostEvent } from "../shared/GameHostEvent";
import type { GameHostListener } from "../shared/GameHostListener";
import type { GameIntent } from "../shared/GameIntent";
import { isNewMatch } from "../shared/isNewMatch";
import { parseServerMessage } from "../shared/parseServerMessage";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { PlayerView } from "../shared/PlayerView";
import type { RematchIntent } from "../shared/RematchIntent";
import { ROOM_SOCKET_PROTOCOL } from "../shared/ROOM_SOCKET_PROTOCOL";
import type { RoomView } from "../shared/RoomView";
import type { ServerMessage } from "../shared/ServerMessage";
import { ATTEMPTS_BEFORE_LOGIN_IN_DOUBT } from "./ATTEMPTS_BEFORE_LOGIN_IN_DOUBT";
import type { ConnectionLoss } from "./ConnectionLoss";
import { lastStatusOf } from "./lastStatusOf";
import type { RemoteGameHostOptions } from "./RemoteGameHostOptions";
import { ReconnectingSocket } from "./ReconnectingSocket";

type ChatServerMessage = Extract<
  ServerMessage,
  { readonly type: "chat" | "chat_history" | "chat_sent" | "chat_refused" }
>;

function isFromAnotherVersion(message: ServerMessage): boolean {
  return (
    message.protocolVersion !== PROTOCOL_VERSION ||
    (message.type === "rejected" && message.reason === "wrong_protocol_version")
  );
}

export class RemoteGameHost implements GameHost {
  private readonly options: RemoteGameHostOptions;
  private readonly socket: ReconnectingSocket;
  private readonly listeners = new Set<GameHostListener>();
  private readonly unanswered = new Map<ActionId, string>();
  private readonly unansweredChat = new Map<ActionId, string>();
  private status: ConnectionStatus = "connecting";
  private latestView: PlayerView | null = null;
  private latestServerTime = 0;
  private latestRoom: RoomView | null = null;

  constructor(options: RemoteGameHostOptions) {
    this.options = options;
    this.socket = new ReconnectingSocket(
      {
        url: options.roomUrl,
        protocols: [ROOM_SOCKET_PROTOCOL, options.token],
        openSocket: options.openSocket,
        scheduleRetry: options.scheduleRetry,
      },
      {
        onOpen: () => {
          this.whenOpened();
        },
        onMessage: (text) => {
          this.whenMessageArrives(text);
        },
        onClose: (loss) => {
          this.whenConnectionLost(loss);
        },
      },
    );
  }

  sendIntent(intent: GameIntent): ActionId {
    const actionId = this.options.newActionId();
    const message: ActionMessage = {
      ...intent,
      protocolVersion: PROTOCOL_VERSION,
      token: this.options.token,
      actionId,
      stateVersion: this.latestView?.stateVersion ?? 0,
    };
    const text = JSON.stringify(message);
    this.unanswered.set(actionId, text);
    if (this.status === "connected") {
      this.socket.send(text);
    }
    return actionId;
  }

  sendRematchIntent(intent: RematchIntent): ActionId {
    const actionId = this.options.newActionId();
    this.sendWhileConnected({
      ...intent,
      protocolVersion: PROTOCOL_VERSION,
      token: this.options.token,
      actionId,
    });
    return actionId;
  }

  sendChatIntent(intent: ChatIntent): ActionId {
    const actionId = this.options.newActionId();
    const message: ClientMessage = {
      ...intent,
      protocolVersion: PROTOCOL_VERSION,
      token: this.options.token,
      actionId,
    };
    this.unansweredChat.set(actionId, JSON.stringify(message));
    this.sendWhileConnected(message);
    return actionId;
  }

  requestResync(): void {
    this.sendWhileConnected({
      type: "resync",
      protocolVersion: PROTOCOL_VERSION,
      token: this.options.token,
    });
  }

  subscribe(listener: GameHostListener): () => void {
    this.listeners.add(listener);
    listener({ type: "connection", status: this.status });
    if (this.latestView !== null) {
      listener({ type: "view", view: this.latestView, serverTime: this.latestServerTime });
    }
    if (this.latestRoom !== null) {
      listener({ type: "room", room: this.latestRoom });
    }
    return () => {
      this.listeners.delete(listener);
    };
  }

  close(): void {
    this.stop("closed");
  }

  private sendWhileConnected(message: ClientMessage): void {
    if (this.status === "connected") {
      this.socket.send(JSON.stringify(message));
    }
  }

  private whenOpened(): void {
    this.setStatus("connected");
    for (const text of [...this.unanswered.values(), ...this.unansweredChat.values()]) {
      this.socket.send(text);
    }
  }

  private whenConnectionLost({ code, failedAttempts }: ConnectionLoss): void {
    const lastStatus = lastStatusOf(code);
    if (lastStatus !== null) {
      this.stop(lastStatus);
      return;
    }
    this.setStatus("reconnecting");
    if (failedAttempts >= ATTEMPTS_BEFORE_LOGIN_IN_DOUBT) {
      this.emit({ type: "login_in_doubt" });
    }
  }

  private whenMessageArrives(text: string): void {
    const parsed = parseServerMessage(text);
    if (!parsed.ok) {
      return;
    }
    const message = parsed.value;
    if (isFromAnotherVersion(message)) {
      this.stop("outdated");
      return;
    }
    this.handle(message);
  }

  private handle(message: ServerMessage): void {
    switch (message.type) {
      case "view":
        if (isNewMatch(this.latestView, message.view)) {
          this.unanswered.clear();
        }
        this.latestView = message.view;
        this.latestServerTime = message.serverTime;
        this.emit({ type: "view", view: message.view, serverTime: message.serverTime });
        return;
      case "room_view":
        this.latestRoom = message.room;
        this.emit({ type: "room", room: message.room });
        return;
      case "accepted":
        this.forgetUnanswered(message.actionId);
        this.emit({ type: "accepted", actionId: message.actionId });
        return;
      case "rejected":
        if (message.actionId !== null) {
          this.forgetUnanswered(message.actionId);
        }
        this.emit({ type: "rejected", actionId: message.actionId, reason: message.reason });
        if (message.reason === "stale_state") {
          this.requestResync();
        }
        return;
      case "chat":
      case "chat_history":
      case "chat_sent":
      case "chat_refused":
        this.handleChat(message);
        return;
      default: {
        const unhandled: never = message;
        throw new Error(`Unhandled server message ${JSON.stringify(unhandled)}`);
      }
    }
  }

  private handleChat(message: ChatServerMessage): void {
    if ("actionId" in message) {
      this.forgetUnanswered(message.actionId);
    }
    this.emit(message);
  }

  private forgetUnanswered(actionId: ActionId): void {
    this.unanswered.delete(actionId);
    this.unansweredChat.delete(actionId);
  }

  private stop(status: ConnectionStatus): void {
    this.setStatus(status);
    this.socket.close();
  }

  private setStatus(status: ConnectionStatus): void {
    if (status !== this.status) {
      this.status = status;
      this.emit({ type: "connection", status });
    }
  }

  private emit(event: GameHostEvent): void {
    for (const listener of [...this.listeners]) {
      listener(event);
    }
  }
}
