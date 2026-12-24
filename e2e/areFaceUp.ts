import type { HexKey } from "../src/shared/HexKey";
import { latestViewIn } from "./latestViewIn";
import type { WorkerTraffic } from "./WorkerTraffic";

export function areFaceUp(traffic: WorkerTraffic, hexes: ReadonlyArray<HexKey>): boolean {
  const view = latestViewIn(traffic);
  return hexes.every((at) => view.hexes.some((hex) => hex.at === at && hex.kind === "face_up"));
}
