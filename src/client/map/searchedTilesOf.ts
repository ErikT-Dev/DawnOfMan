import type { HexKey } from "../../shared/HexKey";
import type { HexView } from "../../shared/HexView";
import type { SearchedTile } from "./SearchedTile";

export function searchedTilesOf(
  hexes: ReadonlyArray<HexView>,
  found: ReadonlyArray<HexKey>,
  choosable: ReadonlyArray<HexKey>,
): ReadonlyArray<SearchedTile> {
  return hexes
    .filter(({ kind }) => kind === "face_up")
    .map(({ at }) => ({ at, isFound: found.includes(at) }))
    .filter(({ at, isFound }) => isFound || !choosable.includes(at));
}
