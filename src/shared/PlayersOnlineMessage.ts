import type { OnlinePlayerView } from "./OnlinePlayerView";

export type PlayersOnlineMessage = {
  readonly type: "players_online";
  readonly protocolVersion: number;
  readonly players: ReadonlyArray<OnlinePlayerView>;
};
