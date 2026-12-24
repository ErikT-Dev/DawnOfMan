import type { RoomSize } from "../shared/RoomSize";

export type NewRoom = {
  readonly isPublic: boolean;
  readonly size: RoomSize;
};
