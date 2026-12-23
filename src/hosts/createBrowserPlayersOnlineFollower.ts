import { createPlayersOnlineFollower } from "./createPlayersOnlineFollower";
import type { FollowPlayersOnline } from "./FollowPlayersOnline";
import { openBrowserRoomSocket } from "./openBrowserRoomSocket";
import { scheduleBrowserRetry } from "./scheduleBrowserRetry";
import { socketUrl } from "./socketUrl";

const PLAYERS_ONLINE_PATH = "/api/players-online/connect";

export function createBrowserPlayersOnlineFollower(): FollowPlayersOnline {
  return createPlayersOnlineFollower({
    url: socketUrl(window.location.href, PLAYERS_ONLINE_PATH),
    openSocket: openBrowserRoomSocket,
    scheduleRetry: scheduleBrowserRetry,
  });
}
