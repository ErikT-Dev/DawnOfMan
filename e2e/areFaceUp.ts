import { parseServerMessage } from "../src/shared/parseServerMessage";
import type { HexKey } from "../src/shared/HexKey";
import type { PlayerView } from "../src/shared/PlayerView";
import type { WorkerTraffic } from "./WorkerTraffic";

function latestView(traffic: WorkerTraffic): PlayerView | null {
  const views = traffic.roomMessages().flatMap((frame) => {
    const message = parseServerMessage(frame);
    return message.ok && message.value.type === "view" ? [message.value.view] : [];
  });
  return views.at(-1) ?? null;
}

export function areFaceUp(traffic: WorkerTraffic, hexes: ReadonlyArray<HexKey>): boolean {
  const view = latestView(traffic);
  return hexes.every((at) =>
    (view?.hexes ?? []).some((hex) => hex.at === at && hex.kind === "face_up"),
  );
}
