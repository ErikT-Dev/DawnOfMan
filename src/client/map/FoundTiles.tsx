import type { ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import type { HexView } from "../../shared/HexView";
import { FOUND_TILE_RENDER_ORDERS } from "./FOUND_TILE_RENDER_ORDERS";
import type { MapPaintings } from "./paintings/MapPaintings";
import { TILE_SHADE_PAINTING } from "./paintings/TILE_SHADE_PAINTING";
import { searchedTilesOf } from "./searchedTilesOf";
import { TileGlow } from "./TileGlow";
import { TileShade } from "./TileShade";

type Props = {
  readonly hexes: ReadonlyArray<HexView>;
  readonly found: ReadonlyArray<HexKey> | null;
  readonly choosable: ReadonlyArray<HexKey>;
  readonly paintings: MapPaintings | null;
};

export function FoundTiles(props: Props): ReactElement | null {
  const { hexes, found, choosable, paintings } = props;
  if (found === null) {
    return null;
  }
  return (
    <>
      {searchedTilesOf(hexes, found, choosable).map(({ at, isFound }) =>
        isFound ? (
          <TileGlow
            key={at}
            at={at}
            look="found"
            edgesOutside={0}
            layerOrder={FOUND_TILE_RENDER_ORDERS.glow}
          />
        ) : (
          <TileShade key={at} at={at} painting={paintings?.[TILE_SHADE_PAINTING] ?? null} />
        ),
      )}
    </>
  );
}
