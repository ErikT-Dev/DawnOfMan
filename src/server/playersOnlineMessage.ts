import type { OnlinePlayerView } from "../shared/OnlinePlayerView";
import type { PlayersOnlineMessage } from "../shared/PlayersOnlineMessage";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { OpenTab } from "./OpenTab";

function byUsername(one: OnlinePlayerView, other: OnlinePlayerView): number {
  return one.username.toLowerCase() < other.username.toLowerCase() ? -1 : 1;
}

export function playersOnlineMessage(tabs: ReadonlyArray<OpenTab>): PlayersOnlineMessage {
  const players = new Map(
    tabs.flatMap(({ player }) =>
      player === null ? [] : [[player.account, { account: player.account, ...player.shown }]],
    ),
  );
  return {
    type: "players_online",
    protocolVersion: PROTOCOL_VERSION,
    players: [...players.values()].sort(byUsername),
  };
}
