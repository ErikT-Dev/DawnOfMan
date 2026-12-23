import type { PlayerIcon } from "./PlayerIcon";
import type { PlayerStatus } from "./PlayerStatus";

export type OnlinePlayerView = {
  readonly username: string;
  readonly icon: PlayerIcon;
  readonly status: PlayerStatus;
};
