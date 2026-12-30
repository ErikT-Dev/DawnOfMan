import type { HexKey } from "../../shared/HexKey";
import type { HexView } from "../../shared/HexView";
import { hexNeighbours } from "../hexNeighbours";
import { discoveredSeaOf } from "./discoveredSeaOf";
import { FOG_HEXES } from "./FOG_HEXES";

export function outermostSeaOf(hexes: ReadonlyArray<HexView>): ReadonlyArray<HexKey> {
  return discoveredSeaOf(hexes).filter((at) =>
    hexNeighbours(at).some((neighbour) => !FOG_HEXES.includes(neighbour)),
  );
}
