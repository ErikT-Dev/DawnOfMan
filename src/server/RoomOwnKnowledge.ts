import type { ChatPlayer } from "./ChatPlayer";
import type { RematchQuestion } from "./RematchQuestion";

export type RoomOwnKnowledge = {
  readonly rematch: RematchQuestion | null;
  readonly chatPlayers: ReadonlyArray<ChatPlayer>;
};
