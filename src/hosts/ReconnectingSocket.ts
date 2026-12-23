import type { ReconnectingSocketHandlers } from "./ReconnectingSocketHandlers";
import type { ReconnectingSocketOptions } from "./ReconnectingSocketOptions";
import { RETRY_DELAYS_MS } from "./RETRY_DELAYS_MS";
import type { RoomSocket } from "./RoomSocket";

const LONGEST_RETRY_DELAY_MS = 30_000;

export class ReconnectingSocket {
  private readonly options: ReconnectingSocketOptions;
  private readonly handlers: ReconnectingSocketHandlers;
  private socket: RoomSocket | null = null;
  private isStopped = false;
  private failedAttempts = 0;

  constructor(options: ReconnectingSocketOptions, handlers: ReconnectingSocketHandlers) {
    this.options = options;
    this.handlers = handlers;
    this.open();
  }

  send(text: string): void {
    this.socket?.send(text);
  }

  close(): void {
    const socket = this.socket;
    this.isStopped = true;
    this.socket = null;
    socket?.close();
  }

  private open(): void {
    const { url, protocols, openSocket } = this.options;
    const opening = openSocket(url, protocols, {
      onOpen: () => {
        if (opening === this.socket) {
          this.failedAttempts = 0;
          this.handlers.onOpen();
        }
      },
      onMessage: (text) => {
        if (opening === this.socket) {
          this.handlers.onMessage(text);
        }
      },
      onClose: (code) => {
        if (opening === this.socket) {
          this.retryLater(code);
        }
      },
    });
    this.socket = opening;
  }

  private retryLater(code: number): void {
    this.socket = null;
    this.handlers.onClose({ code, failedAttempts: this.failedAttempts });
    if (this.isStopped) {
      return;
    }
    const delay = RETRY_DELAYS_MS[this.failedAttempts] ?? LONGEST_RETRY_DELAY_MS;
    this.failedAttempts += 1;
    this.options.scheduleRetry(() => {
      if (!this.isStopped) {
        this.open();
      }
    }, delay);
  }
}
