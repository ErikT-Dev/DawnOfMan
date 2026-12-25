import type { RoomLoss } from "../shared/RoomLoss";
import type { RoomView } from "../shared/RoomView";
import type { RoomFarewell } from "./RoomFarewell";

export function farewellReason(
  { state }: RoomView,
  loss: RoomLoss,
  closing: RoomFarewell["reason"],
): RoomFarewell["reason"] {
  if (state === "ended") {
    return "room_ended";
  }
  if (loss === "match_closed") {
    return closing;
  }
  return state === "running" ? "left_running_room" : loss;
}
