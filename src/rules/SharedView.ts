import type { PlayerView } from "../shared/PlayerView";

export type SharedView = Omit<
  PlayerView,
  "seat" | "stateVersion" | "gatheringOptions" | "waitingChoice" | "own"
>;
