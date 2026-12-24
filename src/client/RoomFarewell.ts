import type { RoomLoss } from "../shared/RoomLoss";

export type RoomFarewell = {
  readonly code: string;
  readonly reason: RoomLoss | "declined" | "room_ended" | "closed_by_vote" | "closed_alone";
};
