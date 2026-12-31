import { FARTHEST_ISLAND_REACH } from "../../../shared/FARTHEST_ISLAND_REACH";
import type { HexKey } from "../../../shared/HexKey";

const REACH = FARTHEST_ISLAND_REACH;

export const CORNER_TILES: ReadonlyArray<HexKey> = [
  `${REACH},0`,
  `0,${REACH}`,
  `${-REACH},${REACH}`,
  `${-REACH},0`,
  `0,${-REACH}`,
  `${REACH},${-REACH}`,
];
