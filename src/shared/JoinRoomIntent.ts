import type { SiteEnvelope } from "./SiteEnvelope";

export type JoinRoomIntent = SiteEnvelope & {
  readonly type: "join_room";
  readonly code: string;
};
