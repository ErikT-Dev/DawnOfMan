import type { SiteEnvelope } from "./SiteEnvelope";
import type { RoomSize } from "./RoomSize";

export type CreateRoomIntent = SiteEnvelope & {
  readonly type: "create_room";
  readonly isPublic: boolean;
  readonly size: RoomSize;
  readonly humanCheck?: string;
};
