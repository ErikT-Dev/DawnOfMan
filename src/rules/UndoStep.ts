import type { MapHex } from "./MapHex";
import type { Tribe } from "./Tribe";

export type UndoStep = {
  readonly tribe: Tribe;
  readonly hexes: ReadonlyArray<MapHex>;
};
