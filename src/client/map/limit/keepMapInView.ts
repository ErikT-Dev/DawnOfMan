import { CAMERA_TILT } from "../CAMERA_TILT";
import { fittedScaleOf } from "../fittedScaleOf";
import { FOG_HEXES } from "../FOG_HEXES";
import type { MapCamera } from "../MapCamera";
import type { ScreenSize } from "../ScreenSize";
import { WHOLE_FOG_CAMERA } from "../WHOLE_FOG_CAMERA";
import { WHOLE_FOG_MARGIN } from "../WHOLE_FOG_MARGIN";
import { allowedPansOf } from "./allowedPansOf";
import { MAP_OUTLINE } from "./MAP_OUTLINE";
import { MOST_OUTSIDE_SHARE } from "./MOST_OUTSIDE_SHARE";
import { nearestPlaceIn } from "./nearestPlaceIn";
import { outsideShareOf } from "./outsideShareOf";

export function keepMapInView(camera: MapCamera, room: ScreenSize): MapCamera {
  if (camera.zoom <= WHOLE_FOG_CAMERA.zoom) {
    return WHOLE_FOG_CAMERA;
  }
  const scale = fittedScaleOf(FOG_HEXES, WHOLE_FOG_MARGIN, CAMERA_TILT, room) * camera.zoom;
  const outline = MAP_OUTLINE.map(([x, z]) => ({
    x: x * scale,
    y: z * scale * Math.cos(CAMERA_TILT),
  }));
  const pan = { x: camera.panX, y: camera.panY };
  if (outsideShareOf(outline, pan, room) <= MOST_OUTSIDE_SHARE) {
    return camera;
  }
  const { x, y } = nearestPlaceIn(allowedPansOf({ outline, scale, room }), pan);
  return { ...camera, panX: x, panY: y };
}
