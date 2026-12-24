import type { PublicRoomView } from "./PublicRoomView";

export type PublicRoomsMessage = {
  readonly type: "public_rooms";
  readonly protocolVersion: number;
  readonly rooms: ReadonlyArray<PublicRoomView>;
};
