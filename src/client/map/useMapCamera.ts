import {
  useRef,
  useState,
  type Dispatch,
  type RefObject,
  type SetStateAction,
  type WheelEvent,
} from "react";
import type { MapCamera } from "./MapCamera";
import type { MapCameraControl } from "./MapCameraControl";
import type { MapPointerHandlers } from "./MapPointerHandlers";
import type { ScreenOffset } from "./ScreenOffset";
import { WHOLE_ISLAND_CAMERA } from "./WHOLE_ISLAND_CAMERA";
import { zoomCamera } from "./zoomCamera";

type DragStart = ScreenOffset & { readonly camera: MapCamera };

type Gesture = {
  readonly camera: MapCamera;
  readonly setCamera: Dispatch<SetStateAction<MapCamera>>;
  readonly dragStart: RefObject<DragStart | null>;
  readonly hasDragged: RefObject<boolean>;
};

const ZOOM_STEP = 1.25;
const DRAG_DISTANCE = 4;
const CENTRE: ScreenOffset = { x: 0, y: 0 };
const PRIMARY_BUTTON = 0;

function offsetFromCentre(event: WheelEvent<HTMLElement>): ScreenOffset {
  const area = event.currentTarget.getBoundingClientRect();
  return {
    x: event.clientX - area.left - area.width / 2,
    y: event.clientY - area.top - area.height / 2,
  };
}

function pointerHandlersOf({
  camera,
  setCamera,
  dragStart,
  hasDragged,
}: Gesture): MapPointerHandlers {
  return {
    onWheel: (event) => {
      const focus = offsetFromCentre(event);
      const factor = event.deltaY < 0 ? ZOOM_STEP : 1 / ZOOM_STEP;
      setCamera((current) => zoomCamera(current, factor, focus));
    },
    onPointerDown: (event) => {
      hasDragged.current = false;
      dragStart.current =
        event.button === PRIMARY_BUTTON ? { x: event.clientX, y: event.clientY, camera } : null;
    },
    onPointerMove: (event) => {
      const start = dragStart.current;
      if (start === null) {
        return;
      }
      const x = event.clientX - start.x;
      const y = event.clientY - start.y;
      if (!hasDragged.current && Math.hypot(x, y) < DRAG_DISTANCE) {
        return;
      }
      hasDragged.current = true;
      setCamera({ ...start.camera, panX: start.camera.panX + x, panY: start.camera.panY + y });
    },
    onPointerUp: () => {
      dragStart.current = null;
    },
    onPointerLeave: () => {
      dragStart.current = null;
    },
  };
}

export function useMapCamera(): MapCameraControl {
  const [camera, setCamera] = useState<MapCamera>(WHOLE_ISLAND_CAMERA);
  const dragStart = useRef<DragStart | null>(null);
  const hasDragged = useRef(false);
  return {
    camera,
    zoomIn: () => {
      setCamera((current) => zoomCamera(current, ZOOM_STEP, CENTRE));
    },
    zoomOut: () => {
      setCamera((current) => zoomCamera(current, 1 / ZOOM_STEP, CENTRE));
    },
    showWholeIsland: () => {
      setCamera(WHOLE_ISLAND_CAMERA);
    },
    unlessDragged: (action) => (value) => {
      if (!hasDragged.current) {
        action(value);
      }
    },
    pointerHandlers: pointerHandlersOf({ camera, setCamera, dragStart, hasDragged }),
  };
}
