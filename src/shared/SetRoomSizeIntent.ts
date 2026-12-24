import type { RoomSize } from "./RoomSize";
import type { SiteEnvelope } from "./SiteEnvelope";

export type SetRoomSizeIntent = SiteEnvelope & {
  readonly type: "set_room_size";
  readonly code: string;
  readonly size: RoomSize;
};
