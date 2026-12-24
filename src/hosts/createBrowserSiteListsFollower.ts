import { createSiteListsFollower } from "./createSiteListsFollower";
import type { FollowSiteLists } from "./FollowSiteLists";
import { openBrowserRoomSocket } from "./openBrowserRoomSocket";
import { scheduleBrowserRetry } from "./scheduleBrowserRetry";
import { socketUrl } from "./socketUrl";

const PLAYERS_ONLINE_PATH = "/api/players-online/connect";

export function createBrowserSiteListsFollower(): FollowSiteLists {
  return createSiteListsFollower({
    url: socketUrl(window.location.href, PLAYERS_ONLINE_PATH),
    openSocket: openBrowserRoomSocket,
    scheduleRetry: scheduleBrowserRetry,
  });
}
