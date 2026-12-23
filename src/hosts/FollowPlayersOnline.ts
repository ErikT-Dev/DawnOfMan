import type { OnlinePlayerView } from "../shared/OnlinePlayerView";
import type { SessionToken } from "../shared/SessionToken";

export type FollowPlayersOnline = (
  token: SessionToken | null,
  onPlayers: (players: ReadonlyArray<OnlinePlayerView>) => void,
) => () => void;
