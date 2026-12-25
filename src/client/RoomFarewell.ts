import type { RoomLoss } from "../shared/RoomLoss";

export type RoomFarewell = {
  readonly code: string;
  readonly reason:
    RoomLoss | "declined" | "room_ended" | "left_running_room" | "closed_by_vote" | "closed_alone";
};
