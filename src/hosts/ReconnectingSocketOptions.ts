import type { RoomSocket } from "./RoomSocket";
import type { RoomSocketHandlers } from "./RoomSocketHandlers";

export type ReconnectingSocketOptions = {
  readonly url: string;
  readonly protocols: ReadonlyArray<string>;
  readonly openSocket: (
    url: string,
    protocols: ReadonlyArray<string>,
    handlers: RoomSocketHandlers,
  ) => RoomSocket;
  readonly scheduleRetry: (retry: () => void, delayMs: number) => void;
};
