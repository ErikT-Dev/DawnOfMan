import type { MapCamera } from "./MapCamera";
import type { ScreenOffset } from "./ScreenOffset";
import { WHOLE_FOG_CAMERA } from "./WHOLE_FOG_CAMERA";

const MOST_ZOOM = 4;

export function zoomCamera(camera: MapCamera, factor: number, focus: ScreenOffset): MapCamera {
  const zoom = Math.min(MOST_ZOOM, camera.zoom * factor);
  if (zoom <= WHOLE_FOG_CAMERA.zoom) {
    return WHOLE_FOG_CAMERA;
  }
  const applied = zoom / camera.zoom;
  return {
    zoom,
    panX: focus.x - (focus.x - camera.panX) * applied,
    panY: focus.y - (focus.y - camera.panY) * applied,
  };
}
