import type { HexView } from "./HexView";
import type { Seat } from "./Seat";
import type { TribeView } from "./TribeView";

export type PlayerView = {
  readonly seat: Seat;
  readonly stateVersion: number;
  readonly round: number;
  readonly turn: Seat;
  readonly hexes: ReadonlyArray<HexView>;
  readonly tribes: ReadonlyArray<TribeView>;
};
