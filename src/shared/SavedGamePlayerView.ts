import type { PlayerIcon } from "./PlayerIcon";

export type SavedGamePlayerView = {
  readonly username: string;
  readonly icon: PlayerIcon;
  readonly hasLeft: boolean;
  readonly isWaiting: boolean;
};
