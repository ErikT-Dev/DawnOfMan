import { CAMERA_TILT } from "../../src/client/map/CAMERA_TILT";
import { FOG_HEXES } from "../../src/client/map/FOG_HEXES";
import type { ScreenOffset } from "../../src/client/map/ScreenOffset";
import type { ScreenSize } from "../../src/client/map/ScreenSize";
import { scenePlaceOf } from "../../src/client/map/scenePlaceOf";
import { WHOLE_FOG_CAMERA } from "../../src/client/map/WHOLE_FOG_CAMERA";

const ZOOM_STEP = 1.25;
const MIDDLE = { x: 0, y: 0 };

export function screenPlaceOnMap(
  [across, down]: readonly [number, number],
  screen: ScreenSize,
  stepsIn: number,
): ScreenOffset {
  const camera = { ...WHOLE_FOG_CAMERA, zoom: ZOOM_STEP ** stepsIn };
  const room = { ...screen, offset: MIDDLE };
  const { scale, x, z } = scenePlaceOf(FOG_HEXES, CAMERA_TILT, camera, room);
  return {
    x: screen.width / 2 + x + across * scale,
    y: screen.height / 2 + (z + down * scale) * Math.cos(CAMERA_TILT),
  };
}
