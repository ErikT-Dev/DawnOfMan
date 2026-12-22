import type { ActionId } from "../shared/ActionId";
import type { ActionMessage } from "../shared/ActionMessage";
import type { ConnectionStatus } from "../shared/ConnectionStatus";
import type { GameHost } from "../shared/GameHost";
import type { GameHostEvent } from "../shared/GameHostEvent";
import type { GameHostListener } from "../shared/GameHostListener";
import type { GameIntent } from "../shared/GameIntent";
import { parseServerMessage } from "../shared/parseServerMessage";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { PlayerView } from "../shared/PlayerView";
import type { ResyncMessage } from "../shared/ResyncMessage";
import { ROOM_SOCKET_PROTOCOL } from "../shared/ROOM_SOCKET_PROTOCOL";
import type { ServerMessage } from "../shared/ServerMessage";
import type { RemoteGameHostOptions } from "./RemoteGameHostOptions";
import { RETRY_DELAYS_MS } from "./RETRY_DELAYS_MS";
import type { RoomSocket } from "./RoomSocket";

const LONGEST_RETRY_DELAY_MS = 30_000;

function isFromAnotherVersion(message: ServerMessage): boolean {
  return (
    message.protocolVersion !== PROTOCOL_VERSION ||
    (message.type === "rejected" && message.reason === "wrong_protocol_version")
  );
}

export class RemoteGameHost implements GameHost {
  private readonly options: RemoteGameHostOptions;
  private readonly listeners = new Set<GameHostListener>();
  private readonly unanswered = new Map<ActionId, string>();
  private socket: RoomSocket | null = null;
  private status: ConnectionStatus = "connecting";
  private latestView: PlayerView | null = null;
  private latestServerTime = 0;
  private failedAttempts = 0;

  constructor(options: RemoteGameHostOptions) {
    this.options = options;
    this.open();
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
      this.socket?.send(text);
    }
    return actionId;
  }

  requestResync(): void {
    if (this.status !== "connected") {
      return;
    }
    const message: ResyncMessage = {
      type: "resync",
      protocolVersion: PROTOCOL_VERSION,
      token: this.options.token,
    };
    this.socket?.send(JSON.stringify(message));
  }

  subscribe(listener: GameHostListener): () => void {
    this.listeners.add(listener);
    listener({ type: "connection", status: this.status });
    if (this.latestView !== null) {
      listener({ type: "view", view: this.latestView, serverTime: this.latestServerTime });
    }
    return () => {
      this.listeners.delete(listener);
    };
  }

  close(): void {
    this.stop("closed");
  }

  private open(): void {
    const opening = this.options.openSocket(
      this.options.roomUrl,
      [ROOM_SOCKET_PROTOCOL, this.options.token],
      {
        onOpen: () => {
          this.whenOpened(opening);
        },
        onMessage: (text) => {
          this.whenMessageArrives(opening, text);
        },
        onClose: () => {
          this.whenClosed(opening);
        },
      },
    );
    this.socket = opening;
  }

  private whenOpened(opened: RoomSocket): void {
    if (opened !== this.socket) {
      return;
    }
    this.failedAttempts = 0;
    this.setStatus("connected");
    for (const text of this.unanswered.values()) {
      opened.send(text);
    }
  }

  private whenMessageArrives(receiver: RoomSocket, text: string): void {
    const parsed = parseServerMessage(text);
    if (receiver !== this.socket || !parsed.ok) {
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
        this.latestView = message.view;
        this.latestServerTime = message.serverTime;
        this.emit({ type: "view", view: message.view, serverTime: message.serverTime });
        return;
      case "accepted":
        this.unanswered.delete(message.actionId);
        this.emit({ type: "accepted", actionId: message.actionId });
        return;
      case "rejected":
        if (message.actionId !== null) {
          this.unanswered.delete(message.actionId);
        }
        this.emit({ type: "rejected", actionId: message.actionId, reason: message.reason });
        if (message.reason === "stale_state") {
          this.requestResync();
        }
        return;
      default: {
        const unhandled: never = message;
        throw new Error(`Unhandled server message ${JSON.stringify(unhandled)}`);
      }
    }
  }

  private whenClosed(closed: RoomSocket): void {
    if (closed !== this.socket) {
      return;
    }
    this.socket = null;
    this.setStatus("reconnecting");
    const delay = RETRY_DELAYS_MS[this.failedAttempts] ?? LONGEST_RETRY_DELAY_MS;
    this.failedAttempts += 1;
    this.options.scheduleRetry(() => {
      if (this.status === "reconnecting") {
        this.open();
      }
    }, delay);
  }

  private stop(status: ConnectionStatus): void {
    const socket = this.socket;
    this.socket = null;
    this.setStatus(status);
    socket?.close();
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
