import type { RoomSize } from "./RoomSize";
import type { SiteEnvelope } from "./SiteEnvelope";

export type CreateTestRoomIntent = SiteEnvelope & {
  readonly type: "create_test_room";
  readonly size: RoomSize;
};
