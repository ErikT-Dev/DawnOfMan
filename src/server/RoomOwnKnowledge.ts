import type { ChatPlayer } from "./ChatPlayer";
import type { CloseVote } from "./CloseVote";
import type { RematchQuestion } from "./RematchQuestion";

export type RoomOwnKnowledge = {
  readonly rematch: RematchQuestion | null;
  readonly closeVote: CloseVote | null;
  readonly chatPlayers: ReadonlyArray<ChatPlayer>;
};
