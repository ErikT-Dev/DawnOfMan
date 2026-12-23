import type { ServerMessage } from "../../shared/ServerMessage";
import type { RoomSocket } from "../RoomSocket";
import type { RoomSocketHandlers } from "../RoomSocketHandlers";

type OpenedSocket = {
  readonly url: string;
  readonly protocols: ReadonlyArray<string>;
  readonly handlers: RoomSocketHandlers;
  readonly sent: Array<string>;
  isClosedByClient: boolean;
};

export class FakeRoomConnections {
  readonly opened: Array<OpenedSocket> = [];
  readonly retries: Array<{ readonly retry: () => void; readonly delayMs: number }> = [];

  readonly openSocket = (
    url: string,
    protocols: ReadonlyArray<string>,
    handlers: RoomSocketHandlers,
  ): RoomSocket => {
    const socket: OpenedSocket = { url, protocols, handlers, sent: [], isClosedByClient: false };
    this.opened.push(socket);
    return {
      send: (text) => {
        socket.sent.push(text);
      },
      close: () => {
        socket.isClosedByClient = true;
      },
    };
  };

  readonly scheduleRetry = (retry: () => void, delayMs: number): void => {
    this.retries.push({ retry, delayMs });
  };

  latest(): OpenedSocket {
    const socket = this.opened.at(-1);
    if (socket === undefined) {
      throw new Error("No room connection was opened.");
    }
    return socket;
  }

  open(): void {
    this.latest().handlers.onOpen();
  }

  deliver(message: ServerMessage): void {
    this.deliverText(JSON.stringify(message));
  }

  deliverText(text: string): void {
    this.latest().handlers.onMessage(text);
  }

  dropConnection(code = 1006): void {
    this.latest().handlers.onClose(code);
  }

  runRetries(): void {
    const due = this.retries.splice(0);
    for (const { retry } of due) {
      retry();
    }
  }

  sentMessages(): ReadonlyArray<unknown> {
    return this.opened.flatMap(({ sent }) => sent.map((text): unknown => JSON.parse(text)));
  }
}
