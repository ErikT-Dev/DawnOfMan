import type { MapHex } from "./MapHex";
import type { StartLayout } from "./StartLayout";

export type Island = {
  readonly hexes: ReadonlyArray<MapHex>;
  readonly startHexes: StartLayout;
};
