import type { CloseVoteView } from "../shared/CloseVoteView";

export function closeVoteText({ calledBy }: CloseVoteView, isCaller: boolean): string {
  return isCaller
    ? "You called a vote to close the match and keep it as a saved game."
    : `${calledBy} called a vote to close the match and keep it as a saved game.`;
}

export function closeVoteCountText({ askedCount, yesCount }: CloseVoteView): string {
  return askedCount === 1
    ? `${String(yesCount)} of 1 player asked said yes.`
    : `${String(yesCount)} of ${String(askedCount)} players asked said yes.`;
}
