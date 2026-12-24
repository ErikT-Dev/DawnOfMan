import type { PlayerView } from "../shared/PlayerView";

export type ArrivedView = {
  readonly view: PlayerView;
  readonly clockOffsetMs: number;
};
