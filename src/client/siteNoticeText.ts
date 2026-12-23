import type { RoomLoss } from "../shared/RoomLoss";
import { REASON_TEXTS } from "./REASON_TEXTS";
import type { SiteStoreState } from "./SiteStoreState";

const UNREACHABLE_TEXT = "The site could not be reached. Check your connection and try again.";

const ROOM_LOSS_TEXTS: Readonly<Record<RoomLoss, string>> = {
  left_room: "You are no longer in the room.",
  start_not_accepted:
    "You did not accept the start in time, so you are no longer in the room. You can join it again after 2 minutes.",
};

export function siteNoticeText({ failure, rejection, roomLoss }: SiteStoreState): string | null {
  if (failure === "unreachable") {
    return UNREACHABLE_TEXT;
  }
  if (rejection === null && roomLoss !== null) {
    return ROOM_LOSS_TEXTS[roomLoss];
  }
  return rejection === null || rejection === "link_expired" ? null : REASON_TEXTS[rejection];
}
