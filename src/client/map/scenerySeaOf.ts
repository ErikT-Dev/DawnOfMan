import type { HexKey } from "../../shared/HexKey";
import type { HexView } from "../../shared/HexView";
import { hexNeighbours } from "../hexNeighbours";
import { SCENERY_SEA_RINGS } from "./SCENERY_SEA_RINGS";

function nextRingOf(
  ring: ReadonlyArray<HexKey>,
  taken: ReadonlyArray<HexKey>,
): ReadonlyArray<HexKey> {
  const outside = ring.flatMap(hexNeighbours).filter((at) => !taken.includes(at));
  return outside.filter((at, index) => outside.indexOf(at) === index);
}

export function scenerySeaOf(hexes: ReadonlyArray<HexView>): ReadonlyArray<HexKey> {
  const island = hexes.map((hex) => hex.at);
  const rings = Array.from({ length: SCENERY_SEA_RINGS }).reduce<{
    readonly ring: ReadonlyArray<HexKey>;
    readonly taken: ReadonlyArray<HexKey>;
  }>(
    ({ ring, taken }) => {
      const next = nextRingOf(ring, taken);
      return { ring: next, taken: [...taken, ...next] };
    },
    { ring: island, taken: island },
  );
  return rings.taken.slice(island.length);
}
