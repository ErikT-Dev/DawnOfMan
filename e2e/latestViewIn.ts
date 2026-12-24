import { parseServerMessage } from "../src/shared/parseServerMessage";
import type { PlayerView } from "../src/shared/PlayerView";
import type { WorkerTraffic } from "./WorkerTraffic";

export function latestViewIn(traffic: WorkerTraffic): PlayerView {
  const views = traffic.roomMessages().flatMap((frame) => {
    const message = parseServerMessage(frame);
    return message.ok && message.value.type === "view" ? [message.value.view] : [];
  });
  const latest = views.at(-1);
  if (latest === undefined) {
    throw new Error("the room sent no view");
  }
  return latest;
}
