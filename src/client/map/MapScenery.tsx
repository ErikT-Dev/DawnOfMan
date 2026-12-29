import { useMemo, type ReactElement } from "react";
import type { PlayerView } from "../../shared/PlayerView";
import { hexCentre } from "../hexCentre";
import { coastPiecesOf } from "./coastPiecesOf";
import { discoveredSeaOf } from "./discoveredSeaOf";
import type { MapPaintings } from "./paintings/MapPaintings";
import { PaintedCoast } from "./paintings/PaintedCoast";
import { PaintedTile } from "./paintings/PaintedTile";
import { PaintedTileBase } from "./paintings/PaintedTileBase";
import { tilePaintingNameOf } from "./paintings/tilePaintingNameOf";

type Props = {
  readonly view: PlayerView;
  readonly paintings: MapPaintings | null;
};

export function MapScenery({ view, paintings }: Props): ReactElement {
  const sea = useMemo(() => discoveredSeaOf(view.hexes), [view.hexes]);
  const coast = useMemo(() => coastPiecesOf(view.hexes), [view.hexes]);
  return (
    <>
      {sea.map((at) => {
        const [x, z] = hexCentre(at);
        const painting = paintings?.[tilePaintingNameOf(at, "Sea")];
        return (
          <group key={at}>
            <group position={[x, 0, z]}>
              <PaintedTileBase />
            </group>
            {painting === undefined ? null : <PaintedTile at={at} land="Sea" painting={painting} />}
          </group>
        );
      })}
      <PaintedCoast view={view} pieces={coast} paintings={paintings} />
    </>
  );
}
