import type { MapCamera } from "./MapCamera";
import type { MapPointerHandlers } from "./MapPointerHandlers";

export type MapCameraControl = {
  readonly camera: MapCamera;
  readonly zoomIn: () => void;
  readonly zoomOut: () => void;
  readonly showWholeIsland: () => void;
  readonly panUp: () => void;
  readonly panDown: () => void;
  readonly panLeft: () => void;
  readonly panRight: () => void;
  readonly unlessDragged: <Value>(action: (value: Value) => void) => (value: Value) => void;
  readonly pointerHandlers: MapPointerHandlers;
};
