import { FARTHEST_ISLAND_REACH } from "../../shared/FARTHEST_ISLAND_REACH";
import type { HexKey } from "../../shared/HexKey";

const STEPS = Array.from(
  Array(2 * FARTHEST_ISLAND_REACH + 1).keys(),
  (index) => index - FARTHEST_ISLAND_REACH,
);

export const FOG_HEXES: ReadonlyArray<HexKey> = STEPS.flatMap((q) =>
  STEPS.filter((r) => Math.abs(q + r) <= FARTHEST_ISLAND_REACH).map((r): HexKey => `${q},${r}`),
);
