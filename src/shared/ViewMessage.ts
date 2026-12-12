import type { PlayerView } from "./PlayerView";

export type ViewMessage = {
  readonly type: "view";
  readonly protocolVersion: number;
  readonly view: PlayerView;
};
