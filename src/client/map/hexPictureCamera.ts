import { OrthographicCamera } from "three";
import type { HexKey } from "../../shared/HexKey";
import { HEX_PICTURE } from "../HEX_PICTURE";
import { hexCentre } from "../hexCentre";
import { TILE_TOP } from "./TILE_TOP";

const HEX_RADIUS = 0.97;
const UNITS_PER_PIXEL = (Math.sqrt(3) * HEX_RADIUS) / HEX_PICTURE.hexWidth;
const TILT = Math.acos((HEX_PICTURE.hexHeight * UNITS_PER_PIXEL) / (2 * HEX_RADIUS));
const DISTANCE = 10;

export function hexPictureCamera(at: HexKey): OrthographicCamera {
  const [x, z] = hexCentre(at);
  const halfWidth = (HEX_PICTURE.width * UNITS_PER_PIXEL) / 2;
  const halfHeight = (HEX_PICTURE.height * UNITS_PER_PIXEL) / 2;
  const camera = new OrthographicCamera(
    -halfWidth,
    halfWidth,
    halfHeight,
    -halfHeight,
    1,
    2 * DISTANCE,
  );
  camera.position.set(x, TILE_TOP + DISTANCE * Math.cos(TILT), z + DISTANCE * Math.sin(TILT));
  camera.lookAt(x, TILE_TOP, z);
  return camera;
}
