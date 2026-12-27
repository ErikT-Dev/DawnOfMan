import type { ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import type { HexView } from "../../shared/HexView";
import { FoundTile } from "./FoundTile";
import { searchedTilesOf } from "./searchedTilesOf";

type Props = {
  readonly hexes: ReadonlyArray<HexView>;
  readonly found: ReadonlyArray<HexKey> | null;
  readonly choosable: ReadonlyArray<HexKey>;
};

export function FoundTiles({ hexes, found, choosable }: Props): ReactElement | null {
  if (found === null) {
    return null;
  }
  return (
    <>
      {searchedTilesOf(hexes, found, choosable).map(({ at, isFound }) => (
        <FoundTile key={at} at={at} isFound={isFound} />
      ))}
    </>
  );
}
