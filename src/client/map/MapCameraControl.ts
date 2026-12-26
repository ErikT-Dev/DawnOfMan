import type { MapCamera } from "./MapCamera";
import type { MapPointerHandlers } from "./MapPointerHandlers";
import type { ScreenOffset } from "./ScreenOffset";

export type MapCameraControl = {
  readonly camera: MapCamera;
  readonly zoomIn: () => void;
  readonly zoomOut: () => void;
  readonly panUp: () => void;
  readonly panDown: () => void;
  readonly panLeft: () => void;
  readonly panRight: () => void;
  readonly bringIntoView: (place: ScreenOffset, reach: ScreenOffset) => void;
  readonly unlessDragged: <Value>(action: (value: Value) => void) => (value: Value) => void;
  readonly pointerHandlers: MapPointerHandlers;
};
