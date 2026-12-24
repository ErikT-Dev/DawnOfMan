import { REASON_TEXTS } from "./REASON_TEXTS";
import type { RoomFarewell } from "./RoomFarewell";
import type { SiteStoreState } from "./SiteStoreState";
import { UNREACHABLE_TEXT } from "./UNREACHABLE_TEXT";

const FAREWELL_TEXTS: Readonly<Record<RoomFarewell["reason"], (code: string) => string>> = {
  left_room: (code) =>
    `You are no longer in room ${code}: your connection to it was closed for 10 seconds, or you left it in another tab. You can join it again at once with its code.`,
  start_not_accepted: (code) =>
    `You did not accept the start in time, so you are no longer in room ${code}. You can join it again with its code after 2 minutes.`,
  match_closed: (code) => `The match in room ${code} was closed. It is kept as a saved game.`,
  room_ended: (code) =>
    `You are no longer in room ${code}: its match is over, and the room was closed or you left it in another tab.`,
  declined: (code) =>
    `You declined the start, so you are no longer in room ${code}. You can join it again with its code after 2 minutes.`,
};

export function siteNoticeText({
  failure,
  rejection,
  roomFarewell,
}: SiteStoreState): string | null {
  if (failure === "unreachable") {
    return UNREACHABLE_TEXT;
  }
  if (roomFarewell !== null) {
    return FAREWELL_TEXTS[roomFarewell.reason](roomFarewell.code);
  }
  return rejection === null || rejection === "link_expired" ? null : REASON_TEXTS[rejection];
}
