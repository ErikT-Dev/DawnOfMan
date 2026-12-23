import type { RoomView } from "./RoomView";

export type RoomViewMessage = {
  readonly type: "room_view";
  readonly protocolVersion: number;
  readonly room: RoomView;
};
