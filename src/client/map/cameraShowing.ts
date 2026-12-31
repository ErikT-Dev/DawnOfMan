import type { MapCamera } from "./MapCamera";
import { panCamera } from "./panCamera";
import type { ScreenOffset } from "./ScreenOffset";

type PlaceToShow = {
  readonly place: ScreenOffset;
  readonly reach: ScreenOffset;
  readonly limited: (camera: MapCamera) => MapCamera;
};

const HARDLY_HIDDEN = 1;

function stepInside(value: number, reach: number): number {
  const most = Math.max(0, reach);
  return Math.min(most, Math.max(-most, value)) - value;
}

export function cameraShowing(
  camera: MapCamera,
  { place, reach, limited }: PlaceToShow,
): MapCamera {
  function stepNeededFrom(from: MapCamera): ScreenOffset {
    return {
      x: stepInside(place.x + from.panX - camera.panX, reach.x),
      y: stepInside(place.y + from.panY - camera.panY, reach.y),
    };
  }
  function movedFrom(from: MapCamera): MapCamera {
    const { x, y } = stepNeededFrom(from);
    return x === 0 && y === 0 ? from : limited(panCamera(from, x, y));
  }
  function hiddenIn(shown: MapCamera): number {
    const { x, y } = stepNeededFrom(shown);
    return Math.hypot(x, y);
  }
  const nearest = movedFrom(camera);
  if (hiddenIn(nearest) < HARDLY_HIDDEN) {
    return nearest;
  }
  const fromTheMiddle = movedFrom({ ...camera, panX: 0, panY: 0 });
  return hiddenIn(fromTheMiddle) < hiddenIn(nearest) ? fromTheMiddle : nearest;
}
