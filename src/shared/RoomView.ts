import type { RoomPlayerView } from "./RoomPlayerView";
import type { RoomSize } from "./RoomSize";
import type { RoomState } from "./RoomState";

export type RoomView = {
  readonly code: string;
  readonly size: RoomSize;
  readonly isPublic: boolean;
  readonly state: RoomState;
  readonly players: ReadonlyArray<RoomPlayerView>;
  readonly startQuestionEndsAt: number | null;
  readonly serverTime: number;
};
