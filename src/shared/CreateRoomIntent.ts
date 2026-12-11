import type { MessageEnvelope } from "./MessageEnvelope";
import type { RoomSize } from "./RoomSize";

export type CreateRoomIntent = MessageEnvelope & {
  readonly type: "create_room";
  readonly isPublic: boolean;
  readonly size: RoomSize;
};
