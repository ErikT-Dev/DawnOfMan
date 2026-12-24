import type { Player } from "./Player";
import type { WorkerTraffic } from "./WorkerTraffic";

export type WatchedPlayer = Player & {
  readonly traffic: WorkerTraffic;
};
