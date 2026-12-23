import * as v from "valibot";
import { ACTION_ID_SCHEMA } from "../shared/ACTION_ID_SCHEMA";
import type { SessionToken } from "../shared/SessionToken";
import { openBrowserRoomSocket } from "./openBrowserRoomSocket";
import { RemoteGameHost } from "./RemoteGameHost";
import { roomConnectionUrl } from "./roomConnectionUrl";
import { scheduleBrowserRetry } from "./scheduleBrowserRetry";

export function openRemoteGameHost(roomCode: string, token: SessionToken): RemoteGameHost {
  return new RemoteGameHost({
    roomUrl: roomConnectionUrl(window.location.href, roomCode),
    token,
    openSocket: openBrowserRoomSocket,
    scheduleRetry: scheduleBrowserRetry,
    newActionId: () => v.parse(ACTION_ID_SCHEMA, crypto.randomUUID()),
  });
}
