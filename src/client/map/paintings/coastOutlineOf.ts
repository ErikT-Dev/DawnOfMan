import { CAMERA_TILT } from "../CAMERA_TILT";
import type { CoastLayer } from "../CoastLayer";
import { TILE_SIDES } from "../TILE_SIDES";
import type { TileSide } from "../TileSide";
import type { PaintingOutline } from "./PaintingOutline";

const HALF_TILE = 160;
const HALF_SIDE = HALF_TILE / Math.sqrt(3);
const OVER_THE_EDGE = 8;
const INWARD_REACH: Readonly<Record<CoastLayer, number>> = { shallows: 160, shore: 125, beach: 44 };

export function coastOutlineOf(layer: CoastLayer, side: TileSide): PaintingOutline {
  const angle = (-TILE_SIDES.indexOf(side) * Math.PI) / 3;
  const [across, down] = [Math.cos(angle), Math.sin(angle)];
  function corner(inward: number, isAtTheEnd: boolean): readonly [number, number] {
    const out = HALF_TILE - inward;
    const halfLength = HALF_SIDE + OVER_THE_EDGE + Math.max(0, inward) / Math.sqrt(3);
    const along = isAtTheEnd ? halfLength : -halfLength;
    return [across * out - down * along, (down * out + across * along) * Math.cos(CAMERA_TILT)];
  }
  const reach = INWARD_REACH[layer];
  return [
    corner(reach, false),
    corner(reach, true),
    corner(-OVER_THE_EDGE, true),
    corner(-OVER_THE_EDGE, false),
  ];
}
