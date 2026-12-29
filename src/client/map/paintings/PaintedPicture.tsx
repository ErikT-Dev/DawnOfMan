import type { ReactElement } from "react";
import type { HexKey } from "../../../shared/HexKey";
import { hexCentre } from "../../hexCentre";
import type { MapModelPart } from "../MapModelPart";
import { TILE_TOP } from "../TILE_TOP";
import { PAINTER_UNIT } from "./PAINTER_UNIT";
import { CAMERA_TILT } from "../CAMERA_TILT";
import type { PaintedPlace } from "./PaintedPlace";
import { tileOrderOf } from "./tileOrderOf";

type Props = {
  readonly at: HexKey;
  readonly painting: MapModelPart;
  readonly place: PaintedPlace;
  readonly layerOrder: number;
  readonly isMirrored?: boolean;
};

const HEIGHT = TILE_TOP + 0.002;

export function PaintedPicture(props: Props): ReactElement {
  const { at, painting, place, layerOrder, isMirrored = false } = props;
  const [x, z] = hexCentre(at);
  const { right, down, size } = place;
  return (
    <mesh
      geometry={painting.geometry}
      material={painting.material}
      dispose={null}
      position={[
        x + right * PAINTER_UNIT,
        HEIGHT,
        z + (down * PAINTER_UNIT) / Math.cos(CAMERA_TILT),
      ]}
      scale={[isMirrored ? -size : size, size, size]}
      renderOrder={layerOrder + tileOrderOf(at)}
    />
  );
}
