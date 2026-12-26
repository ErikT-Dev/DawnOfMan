import type { HexKey } from "../../shared/HexKey";
import { fittedScaleOf } from "./fittedScaleOf";
import { FOG_HEXES } from "./FOG_HEXES";
import type { MapCamera } from "./MapCamera";
import type { ScreenSize } from "./ScreenSize";
import { spanOfHexes } from "./spanOfHexes";
import { WHOLE_FOG_CAMERA } from "./WHOLE_FOG_CAMERA";
import { WHOLE_FOG_MARGIN } from "./WHOLE_FOG_MARGIN";

const OPENING_ZOOM = 1.8;
const OPENING_MARGIN = 1.3;

export function openingCameraOf(
  hexes: ReadonlyArray<HexKey>,
  tilt: number,
  room: ScreenSize | null,
): MapCamera {
  if (room === null || hexes.length === 0) {
    return WHOLE_FOG_CAMERA;
  }
  const wholeFog = fittedScaleOf(FOG_HEXES, WHOLE_FOG_MARGIN, tilt, room);
  const closest = fittedScaleOf(hexes, OPENING_MARGIN, tilt, room);
  const zoom = Math.max(WHOLE_FOG_CAMERA.zoom, Math.min(OPENING_ZOOM, closest / wholeFog));
  const fog = spanOfHexes(FOG_HEXES);
  const shown = spanOfHexes(hexes);
  return {
    zoom,
    panX: (fog.across.middle - shown.across.middle) * wholeFog * zoom,
    panY: (fog.down.middle - shown.down.middle) * wholeFog * zoom * Math.cos(tilt),
  };
}
