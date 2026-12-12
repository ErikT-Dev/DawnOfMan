import type { ActionId } from "../shared/ActionId";
import type { SessionToken } from "../shared/SessionToken";
import type { RoomSocket } from "./RoomSocket";
import type { RoomSocketHandlers } from "./RoomSocketHandlers";

export type RemoteGameHostOptions = {
  readonly roomUrl: string;
  readonly token: SessionToken;
  readonly openSocket: (
    url: string,
    protocols: ReadonlyArray<string>,
    handlers: RoomSocketHandlers,
  ) => RoomSocket;
  readonly scheduleRetry: (retry: () => void, delayMs: number) => void;
  readonly newActionId: () => ActionId;
};
