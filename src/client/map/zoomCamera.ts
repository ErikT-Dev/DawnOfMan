import type { MapCamera } from "./MapCamera";
import type { ScreenOffset } from "./ScreenOffset";

const LEAST_ZOOM = 0.7;
const MOST_ZOOM = 4;

export function zoomCamera(camera: MapCamera, factor: number, focus: ScreenOffset): MapCamera {
  const zoom = Math.min(MOST_ZOOM, Math.max(LEAST_ZOOM, camera.zoom * factor));
  const applied = zoom / camera.zoom;
  return {
    zoom,
    panX: focus.x - (focus.x - camera.panX) * applied,
    panY: focus.y - (focus.y - camera.panY) * applied,
  };
}
