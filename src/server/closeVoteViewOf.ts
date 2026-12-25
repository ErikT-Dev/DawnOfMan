import type { CloseVoteView } from "../shared/CloseVoteView";
import type { AccountId } from "../shared/AccountId";
import type { CloseVote } from "./CloseVote";
import type { StoredRoom } from "./StoredRoom";

export function closeVoteViewOf(
  vote: CloseVote | null,
  { players }: Pick<StoredRoom, "players">,
  viewer: AccountId,
): CloseVoteView | null {
  const caller = players.find(({ account }) => account === vote?.caller);
  if (vote === null || caller === undefined) {
    return null;
  }
  const { asked, accepted, endsAt } = vote;
  return {
    calledBy: caller.username,
    askedCount: asked.length,
    yesCount: accepted.length,
    endsAt,
    mustAnswer: asked.includes(viewer) && !accepted.includes(viewer),
  };
}
