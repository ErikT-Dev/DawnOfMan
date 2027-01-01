import { closeVoteRefusalOf } from "../shared/closeVoteRefusalOf";
import type { RoomView } from "../shared/RoomView";
import { SHORT_REASON_TEXTS } from "./SHORT_REASON_TEXTS";

export function whyNoCloseVote(room: RoomView, round: number): string | null {
  const refusal = closeVoteRefusalOf(room, round);
  return refusal === null ? null : SHORT_REASON_TEXTS[refusal];
}
