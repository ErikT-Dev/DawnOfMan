import { REASON_TEXTS } from "./REASON_TEXTS";
import type { RoomFarewell } from "./RoomFarewell";
import type { SiteStoreState } from "./SiteStoreState";
import { UNREACHABLE_TEXT } from "./UNREACHABLE_TEXT";

const KEPT_TEXT = "It is kept as a saved game.";

const FAREWELL_TEXTS: Readonly<
  Record<RoomFarewell["reason"], (code: string, wayBack: string) => string>
> = {
  left_room: (code, wayBack) =>
    `You are no longer in room ${code}: your connection to it was closed for 10 seconds, or you left it in another tab. You can join it again at once ${wayBack}.`,
  start_not_accepted: (code, wayBack) =>
    `You did not accept the start in time, so you are no longer in room ${code}. You can join it again ${wayBack} after 2 minutes.`,
  daily_limit_reached: (code) =>
    `You have taken 2,000 actions today, so you are no longer in room ${code}. You can play again after 00:00 UTC.`,
  match_start_limit: (code) =>
    `You have started 10 matches today, so you are no longer in room ${code}. You can play again after 00:00 UTC.`,
  match_closed: (code) =>
    `The match in room ${code} was closed, by a vote or because every player was away for 5 minutes. ${KEPT_TEXT}`,
  closed_by_vote: (code) => `The players voted to close the match in room ${code}. ${KEPT_TEXT}`,
  closed_alone: (code) =>
    `You closed the match in room ${code}: no other player was connected. ${KEPT_TEXT}`,
  room_ended: (code) =>
    `You are no longer in room ${code}: its match is over, and the room was closed or you left it in another tab.`,
  left_running_room: (code) =>
    `You are no longer in room ${code}: its match was closed or is over, or you left the room in another tab.`,
  declined: (code, wayBack) =>
    `You declined the start, so you are no longer in room ${code}. You can join it again ${wayBack} after 2 minutes.`,
};

function wayBackTo(code: string, view: SiteStoreState["view"]): string {
  return view?.savedGames.some((game) => game.code === code) === true
    ? "from your saved games"
    : "with its code";
}

export function siteNoticeText({
  view,
  failure,
  rejection,
  roomFarewell,
}: SiteStoreState): string | null {
  if (failure === "unreachable") {
    return UNREACHABLE_TEXT;
  }
  if (roomFarewell !== null) {
    const { reason, code } = roomFarewell;
    return FAREWELL_TEXTS[reason](code, wayBackTo(code, view));
  }
  return rejection === null || rejection === "link_expired" ? null : REASON_TEXTS[rejection];
}
