import { useMemo, type ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import { hexCentre } from "../hexCentre";
import { readDesignToken } from "../readDesignToken";
import { FOUND_TILE_RENDER_ORDERS } from "./FOUND_TILE_RENDER_ORDERS";
import type { MapPainting } from "./paintings/MapPainting";
import { overlayMaterial } from "./overlayMaterial";
import { PAINTED_PLACES } from "./paintings/PAINTED_PLACES";
import { PaintedPicture } from "./paintings/PaintedPicture";
import { TILE_TOP } from "./TILE_TOP";

type Props = {
  readonly at: HexKey;
  readonly painting: MapPainting | null;
};

const PLAIN_OPACITY = 0.62;

export function TileShade({ at, painting }: Props): ReactElement {
  const [x, z] = hexCentre(at);
  const plain = useMemo(
    () => overlayMaterial(readDesignToken("--colour-not-found"), PLAIN_OPACITY),
    [],
  );
  return painting === null ? (
    <mesh
      position={[x, TILE_TOP, z]}
      rotation={[-Math.PI / 2, 0, 0]}
      renderOrder={FOUND_TILE_RENDER_ORDERS.shade}
    >
      <circleGeometry args={[1, 6, Math.PI / 2]} />
      <meshBasicMaterial args={plain} />
    </mesh>
  ) : (
    <PaintedPicture
      at={at}
      painting={painting}
      place={PAINTED_PLACES.wholeTile}
      layerOrder={FOUND_TILE_RENDER_ORDERS.shade}
    />
  );
}
