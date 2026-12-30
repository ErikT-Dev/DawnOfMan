import type { ReasonCode } from "./ReasonCode";
import type { RoomView } from "./RoomView";

export function closeVoteRefusalOf(
  { closeVote, calledCloseVoteInRound }: Pick<RoomView, "closeVote" | "calledCloseVoteInRound">,
  round: number,
): ReasonCode | null {
  if (closeVote !== null) {
    return "vote_open";
  }
  return calledCloseVoteInRound === round ? "vote_limit" : null;
}
