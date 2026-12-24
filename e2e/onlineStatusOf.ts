import { parseSiteListMessage } from "../src/shared/parseSiteListMessage";
import type { PlayerStatus } from "../src/shared/PlayerStatus";
import type { WorkerTraffic } from "./WorkerTraffic";

export function onlineStatusOf(username: string, traffic: WorkerTraffic): PlayerStatus | null {
  const lists = traffic.siteMessages().flatMap((text) => {
    const message = parseSiteListMessage(text);
    return message.ok && message.value.type === "players_online" ? [message.value.players] : [];
  });
  return lists.at(-1)?.find((player) => player.username === username)?.status ?? null;
}
