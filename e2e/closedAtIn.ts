import { parseSiteListMessage } from "../src/shared/parseSiteListMessage";
import type { WorkerTraffic } from "./WorkerTraffic";

export function closedAtIn(traffic: WorkerTraffic, code: string): number | null {
  const lists = traffic.siteMessages().flatMap((text) => {
    const message = parseSiteListMessage(text);
    return message.ok && message.value.type === "saved_games" ? [message.value.games] : [];
  });
  return lists.at(-1)?.find((game) => game.code === code)?.closedAt ?? null;
}
