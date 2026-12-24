import type { ROOM_REQUEST_ACTIONS } from "./ROOM_REQUEST_ACTIONS.ts";
import type { SiteStep } from "./SiteStep.ts";

export type RoomRequestStep = Extract<
  SiteStep,
  { readonly action: (typeof ROOM_REQUEST_ACTIONS)[number] }
>;
