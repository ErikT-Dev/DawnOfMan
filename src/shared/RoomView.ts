import type { CloseVoteView } from "./CloseVoteView";
import type { PublicRoomPlayerView } from "./PublicRoomPlayerView";
import type { RoomPlayerView } from "./RoomPlayerView";
import type { RoomSize } from "./RoomSize";
import type { RoomState } from "./RoomState";

export type RoomView = {
  readonly code: string;
  readonly size: RoomSize;
  readonly isPublic: boolean;
  readonly state: RoomState;
  readonly players: ReadonlyArray<RoomPlayerView>;
  readonly matchPlayers: ReadonlyArray<PublicRoomPlayerView>;
  readonly startQuestionEndsAt: number | null;
  readonly rematchQuestionEndsAt: number | null;
  readonly closeVote: CloseVoteView | null;
  readonly calledCloseVoteInRound: number | null;
  readonly recordId: string | null;
  readonly isHeldBack: boolean;
  readonly serverTime: number;
};
