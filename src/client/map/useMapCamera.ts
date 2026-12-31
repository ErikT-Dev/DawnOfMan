import { useCallback, useRef, useState, type RefObject, type WheelEvent } from "react";
import { keepMapInView } from "./limit/keepMapInView";
import type { MapCamera } from "./MapCamera";
import type { MapCameraControl } from "./MapCameraControl";
import type { MapPointerHandlers } from "./MapPointerHandlers";
import type { MapRoom } from "./MapRoom";
import type { ScreenOffset } from "./ScreenOffset";
import { zoomCamera } from "./zoomCamera";

type DragStart = ScreenOffset & { readonly camera: MapCamera };

type ChangeCamera = (change: (current: MapCamera) => MapCamera) => void;

type Gesture = {
  readonly camera: MapCamera;
  readonly roomCentre: ScreenOffset;
  readonly changeCamera: ChangeCamera;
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

function stepInside(value: number, reach: number): number {
  const most = Math.max(0, reach);
  return Math.min(most, Math.max(-most, value)) - value;
}

function pointerHandlersOf({
  camera,
  roomCentre,
  changeCamera,
  dragStart,
  hasDragged,
}: Gesture): MapPointerHandlers {
  return {
    onWheel: (event) => {
      const focus = offsetFromRoomCentre(event, roomCentre);
      const factor = event.deltaY < 0 ? ZOOM_STEP : 1 / ZOOM_STEP;
      changeCamera((current) => zoomCamera(current, factor, focus));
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
      changeCamera(() => panCamera(start.camera, x, y));
    },
    onPointerUp: () => {
      dragStart.current = null;
    },
    onPointerLeave: () => {
      dragStart.current = null;
    },
    onKeyDown: () => {
      hasDragged.current = false;
    },
  };
}

export function useMapCamera(room: MapRoom | null, openingCamera: MapCamera): MapCameraControl {
  const [movedCamera, setMovedCamera] = useState<MapCamera | null>(null);
  const camera = movedCamera ?? openingCamera;
  const dragStart = useRef<DragStart | null>(null);
  const hasDragged = useRef(false);
  const unlessDragged = useCallback<MapCameraControl["unlessDragged"]>(
    (action) => (value) => {
      if (!hasDragged.current) {
        action(value);
      }
    },
    [],
  );
  function changeCamera(change: (current: MapCamera) => MapCamera): void {
    setMovedCamera((current) => {
      const changed = change(current ?? openingCamera);
      return room === null ? changed : keepMapInView(changed, room);
    });
  }
  return {
    camera,
    zoomIn: () => {
      changeCamera((current) => zoomCamera(current, ZOOM_STEP, CENTRE));
    },
    zoomOut: () => {
      changeCamera((current) => zoomCamera(current, 1 / ZOOM_STEP, CENTRE));
    },
    panUp: () => {
      changeCamera((current) => panCamera(current, 0, PAN_STEP));
    },
    panDown: () => {
      changeCamera((current) => panCamera(current, 0, -PAN_STEP));
    },
    panLeft: () => {
      changeCamera((current) => panCamera(current, PAN_STEP, 0));
    },
    panRight: () => {
      changeCamera((current) => panCamera(current, -PAN_STEP, 0));
    },
    bringIntoView: (place, reach) => {
      const x = stepInside(place.x, reach.x);
      const y = stepInside(place.y, reach.y);
      if (x !== 0 || y !== 0) {
        setMovedCamera(panCamera(camera, x, y));
      }
    },
    unlessDragged,
    pointerHandlers: pointerHandlersOf({
      camera,
      roomCentre: room?.offset ?? CENTRE,
      changeCamera,
      dragStart,
      hasDragged,
    }),
  };
}
