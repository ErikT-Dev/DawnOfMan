import type { ChatPlayer } from "./ChatPlayer";
import type { CloseVote } from "./CloseVote";
import type { RematchQuestion } from "./RematchQuestion";

export type RoomOwnKnowledge = {
  readonly rematch: RematchQuestion | null;
  readonly closeVote: CloseVote | null;
  readonly calledCloseVoteInRound: number | null;
  readonly chatPlayers: ReadonlyArray<ChatPlayer>;
};
