import type { MapCamera } from "../MapCamera";
import { panCamera } from "../panCamera";
import type { ScreenOffset } from "../ScreenOffset";
import type { ScreenSize } from "../ScreenSize";
import { WHOLE_FOG_CAMERA } from "../WHOLE_FOG_CAMERA";
import { allowedPansOf } from "./allowedPansOf";
import { hullOf } from "./hullOf";
import { keepMapInView } from "./keepMapInView";
import { nearestPlaceIn } from "./nearestPlaceIn";
import { partInside } from "./partInside";
import { shownMapOf } from "./shownMapOf";

const ROUNDING_SLACK = 0.000_001;

type Places = ReadonlyArray<ScreenOffset>;

function partBetween(places: Places, from: MapCamera, to: MapCamera): Places {
  const sides: ReadonlyArray<(place: ScreenOffset) => number> = [
    ({ x }) => x - Math.min(from.panX, to.panX) + ROUNDING_SLACK,
    ({ x }) => Math.max(from.panX, to.panX) - x + ROUNDING_SLACK,
    ({ y }) => y - Math.min(from.panY, to.panY) + ROUNDING_SLACK,
    ({ y }) => Math.max(from.panY, to.panY) - y + ROUNDING_SLACK,
  ];
  return sides.reduce(partInside, places);
}

export function panToTheEdge(from: MapCamera, by: ScreenOffset, room: ScreenSize): MapCamera {
  const start = keepMapInView(from, room);
  const wanted = panCamera(start, by.x, by.y);
  const kept = keepMapInView(wanted, room);
  if (kept === wanted || kept === WHOLE_FOG_CAMERA) {
    return kept;
  }
  const allowed = hullOf([
    ...allowedPansOf(shownMapOf(start.zoom, room)),
    { x: start.panX, y: start.panY },
  ]);
  const reachable = partBetween(allowed, start, wanted);
  const { x, y } = nearestPlaceIn(reachable, { x: wanted.panX, y: wanted.panY });
  return { ...start, panX: x, panY: y };
}
