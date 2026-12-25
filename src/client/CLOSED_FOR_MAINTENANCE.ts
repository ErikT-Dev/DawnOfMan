import type { SiteStoreState } from "./SiteStoreState";

export const CLOSED_FOR_MAINTENANCE: Partial<SiteStoreState> = {
  isUnderMaintenance: true,
  view: null,
  suggestedUsername: null,
  failure: null,
  rejection: null,
  roomFarewell: null,
  roomPause: null,
};
