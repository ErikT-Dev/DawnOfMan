import type { ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import type { HexView } from "../../shared/HexView";
import { FoundTile } from "./FoundTile";

type Props = {
  readonly hexes: ReadonlyArray<HexView>;
  readonly found: ReadonlyArray<HexKey> | null;
};

export function FoundTiles({ hexes, found }: Props): ReactElement | null {
  if (found === null) {
    return null;
  }
  return (
    <>
      {hexes
        .filter(({ kind }) => kind === "face_up")
        .map(({ at }) => (
          <FoundTile key={at} at={at} isFound={found.includes(at)} />
        ))}
    </>
  );
}
