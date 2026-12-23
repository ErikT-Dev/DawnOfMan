import { parsePlayersOnlineMessage } from "../src/shared/parsePlayersOnlineMessage";
import type { PlayerStatus } from "../src/shared/PlayerStatus";
import type { WorkerTraffic } from "./WorkerTraffic";

export function onlineStatusOf(username: string, traffic: WorkerTraffic): PlayerStatus | null {
  const latest = parsePlayersOnlineMessage(traffic.siteMessages().at(-1) ?? "");
  const players = latest.ok ? latest.value.players : [];
  return players.find((player) => player.username === username)?.status ?? null;
}
