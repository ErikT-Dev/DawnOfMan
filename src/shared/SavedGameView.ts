import type { SavedGamePlayerView } from "./SavedGamePlayerView";

export type SavedGameView = {
  readonly code: string;
  readonly round: number;
  readonly victoryPoints: number;
  readonly closedAt: number;
  readonly players: ReadonlyArray<SavedGamePlayerView>;
};
