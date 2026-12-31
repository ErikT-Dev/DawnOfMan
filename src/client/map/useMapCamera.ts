import { useCallback, useRef, useState, type RefObject, type WheelEvent } from "react";
import { DRAG_DISTANCE } from "../DRAG_DISTANCE";
import { cameraShowing } from "./cameraShowing";
import { keepMapInView } from "./limit/keepMapInView";
import { panToTheEdge } from "./limit/panToTheEdge";
import type { MapCamera } from "./MapCamera";
import type { MapCameraControl } from "./MapCameraControl";
import type { MapPointerHandlers } from "./MapPointerHandlers";
import type { MapRoom } from "./MapRoom";
import { panCamera } from "./panCamera";
import type { ScreenOffset } from "./ScreenOffset";
import { zoomCamera } from "./zoomCamera";

type DragStart = ScreenOffset & { readonly camera: MapCamera };

type ChangeCamera = (change: (current: MapCamera) => MapCamera) => void;

type PanCamera = (from: MapCamera, x: number, y: number) => MapCamera;

type Gesture = {
  readonly camera: MapCamera;
  readonly roomCentre: ScreenOffset;
  readonly changeCamera: ChangeCamera;
  readonly pan: PanCamera;
  readonly dragStart: RefObject<DragStart | null>;
  readonly hasDragged: RefObject<boolean>;
};

const ZOOM_STEP = 1.25;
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

function pointerHandlersOf({
  camera,
  roomCentre,
  changeCamera,
  pan,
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
      changeCamera(() => pan(start.camera, x, y));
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
  function limited(unlimited: MapCamera): MapCamera {
    return room === null ? unlimited : keepMapInView(unlimited, room);
  }
  function pan(from: MapCamera, x: number, y: number): MapCamera {
    return room === null ? panCamera(from, x, y) : panToTheEdge(from, { x, y }, room);
  }
  const camera = limited(movedCamera ?? openingCamera);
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
    setMovedCamera((current) => limited(change(limited(current ?? openingCamera))));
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
      changeCamera((current) => pan(current, 0, PAN_STEP));
    },
    panDown: () => {
      changeCamera((current) => pan(current, 0, -PAN_STEP));
    },
    panLeft: () => {
      changeCamera((current) => pan(current, PAN_STEP, 0));
    },
    panRight: () => {
      changeCamera((current) => pan(current, -PAN_STEP, 0));
    },
    bringIntoView: (place, reach) => {
      const shown = cameraShowing(camera, { place, reach, limited });
      if (shown !== camera) {
        setMovedCamera(shown);
      }
    },
    unlessDragged,
    pointerHandlers: pointerHandlersOf({
      camera,
      roomCentre: room?.offset ?? CENTRE,
      changeCamera,
      pan,
      dragStart,
      hasDragged,
    }),
  };
}
