import type { SessionToken } from "../shared/SessionToken";
import type { SiteStoreState } from "./SiteStoreState";

export function openingSiteState(token: SessionToken | null): SiteStoreState {
  return {
    token,
    view: null,
    suggestedUsername: null,
    playersOnline: null,
    publicRooms: null,
    isUnderMaintenance: false,
    isOpening: token !== null,
    isSending: false,
    rejection: null,
    roomClockOffsetMs: 0,
    roomFarewell: null,
    roomPause: null,
    failure: null,
  };
}
