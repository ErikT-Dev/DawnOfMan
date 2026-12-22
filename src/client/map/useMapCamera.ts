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
  readonly roomCentre: ScreenOffset;
  readonly setCamera: Dispatch<SetStateAction<MapCamera>>;
  readonly dragStart: RefObject<DragStart | null>;
  readonly hasDragged: RefObject<boolean>;
};

const ZOOM_STEP = 1.25;
const DRAG_DISTANCE = 4;
const CENTRE: ScreenOffset = { x: 0, y: 0 };
const PRIMARY_BUTTON = 0;
const PAN_STEP = 120;

function offsetFromRoomCentre(
  event: WheelEvent<HTMLElement>,
  roomCentre: ScreenOffset,
): ScreenOffset {
  const area = event.currentTarget.getBoundingClientRect();
  return {
    x: event.clientX - area.left - area.width / 2 - roomCentre.x,
    y: event.clientY - area.top - area.height / 2 - roomCentre.y,
  };
}

function panCamera(camera: MapCamera, x: number, y: number): MapCamera {
  return { ...camera, panX: camera.panX + x, panY: camera.panY + y };
}

function pointerHandlersOf({
  camera,
  roomCentre,
  setCamera,
  dragStart,
  hasDragged,
}: Gesture): MapPointerHandlers {
  return {
    onWheel: (event) => {
      const focus = offsetFromRoomCentre(event, roomCentre);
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

export function useMapCamera(roomCentre: ScreenOffset): MapCameraControl {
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
    panUp: () => {
      setCamera((current) => panCamera(current, 0, PAN_STEP));
    },
    panDown: () => {
      setCamera((current) => panCamera(current, 0, -PAN_STEP));
    },
    panLeft: () => {
      setCamera((current) => panCamera(current, PAN_STEP, 0));
    },
    panRight: () => {
      setCamera((current) => panCamera(current, -PAN_STEP, 0));
    },
    unlessDragged: (action) => (value) => {
      if (!hasDragged.current) {
        action(value);
      }
    },
    pointerHandlers: pointerHandlersOf({ camera, roomCentre, setCamera, dragStart, hasDragged }),
  };
}
