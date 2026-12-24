import type { SiteEnvelope } from "./SiteEnvelope";

export type LeaveRoomIntent = SiteEnvelope & {
  readonly type: "leave_room";
  readonly code: string;
};
