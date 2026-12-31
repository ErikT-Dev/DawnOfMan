import type { MapCamera } from "../MapCamera";
import type { ScreenSize } from "../ScreenSize";
import { WHOLE_FOG_CAMERA } from "../WHOLE_FOG_CAMERA";
import { allowedPansOf } from "./allowedPansOf";
import { MOST_OUTSIDE_SHARE } from "./MOST_OUTSIDE_SHARE";
import { nearestPlaceIn } from "./nearestPlaceIn";
import { outsideShareOf } from "./outsideShareOf";
import { shownMapOf } from "./shownMapOf";

export function keepMapInView(camera: MapCamera, room: ScreenSize): MapCamera {
  if (camera.zoom <= WHOLE_FOG_CAMERA.zoom) {
    return WHOLE_FOG_CAMERA;
  }
  const map = shownMapOf(camera.zoom, room);
  const pan = { x: camera.panX, y: camera.panY };
  if (outsideShareOf(map.outline, pan, room) <= MOST_OUTSIDE_SHARE) {
    return camera;
  }
  const { x, y } = nearestPlaceIn(allowedPansOf(map), pan);
  return { ...camera, panX: x, panY: y };
}
