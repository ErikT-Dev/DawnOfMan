import type { MapCamera } from "./MapCamera";

export function panCamera(camera: MapCamera, x: number, y: number): MapCamera {
  return { ...camera, panX: camera.panX + x, panY: camera.panY + y };
}
