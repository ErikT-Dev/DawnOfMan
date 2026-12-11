import type { Seat } from "../shared/Seat";
import type { MapHex } from "./MapHex";
import type { Tribe } from "./Tribe";

export type GameState = {
  readonly round: number;
  readonly turn: Seat;
  readonly hexes: ReadonlyArray<MapHex>;
  readonly tribes: ReadonlyArray<Tribe>;
};
