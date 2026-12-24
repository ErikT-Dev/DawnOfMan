import { openBrowserRoomSocket } from "../src/hosts/openBrowserRoomSocket";
import { roomConnectionUrl } from "../src/hosts/roomConnectionUrl";
import type { RoomSocket } from "../src/hosts/RoomSocket";
import type { ActionMessage } from "../src/shared/ActionMessage";
import type { GameIntent } from "../src/shared/GameIntent";
import type { PlayerView } from "../src/shared/PlayerView";
import { parseServerMessage } from "../src/shared/parseServerMessage";
import { PROTOCOL_VERSION } from "../src/shared/PROTOCOL_VERSION";
import { ROOM_SOCKET_PROTOCOL } from "../src/shared/ROOM_SOCKET_PROTOCOL";
import type { SessionToken } from "../src/shared/SessionToken";
import { newActionId } from "./newActionId";

type Waiting = {
  readonly isDone: () => boolean;
  readonly resolve: () => void;
  readonly reject: (failure: Error) => void;
};

export class MatchConnection {
  private readonly socket: RoomSocket;
  private readonly token: SessionToken;
  private view: PlayerView | null = null;
  private unanswered = 0;
  private failure: Error | null = null;
  private waiting: Waiting | null = null;

  constructor(siteUrl: string, code: string, token: SessionToken) {
    this.token = token;
    this.socket = openBrowserRoomSocket(
      roomConnectionUrl(siteUrl, code),
      [ROOM_SOCKET_PROTOCOL, token],
      {
        onOpen: () => undefined,
        onMessage: (text) => {
          this.takeMessage(text);
        },
        onClose: (closeCode) => {
          this.fail(`the room closed a connection with ${String(closeCode)}`);
        },
      },
    );
  }

  async firstView(): Promise<PlayerView> {
    await this.until(() => this.view !== null);
    if (this.view === null) {
      throw new Error("the room sent no view");
    }
    return this.view;
  }

  send(intent: GameIntent, stateVersion: number): void {
    const message: ActionMessage = {
      ...intent,
      protocolVersion: PROTOCOL_VERSION,
      token: this.token,
      actionId: newActionId(),
      stateVersion,
    };
    this.unanswered += 1;
    this.socket.send(JSON.stringify(message));
  }

  async untilAllAccepted(): Promise<void> {
    await this.until(() => this.unanswered === 0);
  }

  close(): void {
    this.socket.close();
  }

  private takeMessage(text: string): void {
    const message = parseServerMessage(text);
    if (!message.ok) {
      this.fail("the room sent a message that cannot be read");
    } else if (message.value.type === "rejected") {
      this.fail(`the room refused an action: ${message.value.reason}`);
    } else if (message.value.type === "accepted") {
      this.unanswered -= 1;
    } else if (message.value.type === "view") {
      this.view = message.value.view;
    }
    this.settle();
  }

  private fail(problem: string): void {
    this.failure = new Error(problem);
    this.settle();
  }

  private async until(isDone: () => boolean): Promise<void> {
    return new Promise((resolve, reject) => {
      this.waiting = { isDone, resolve, reject };
      this.settle();
    });
  }

  private settle(): void {
    if (this.waiting === null) {
      return;
    }
    if (this.failure !== null) {
      this.waiting.reject(this.failure);
      this.waiting = null;
    } else if (this.waiting.isDone()) {
      this.waiting.resolve();
      this.waiting = null;
    }
  }
}
