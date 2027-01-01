import type { ScreenOffset } from "../ScreenOffset";
import { turnOf } from "./turnOf";

function nearestOnEdge(from: ScreenOffset, to: ScreenOffset, place: ScreenOffset): ScreenOffset {
  const x = to.x - from.x;
  const y = to.y - from.y;
  const lengthSquared = x * x + y * y;
  if (lengthSquared === 0) {
    return from;
  }
  const along = ((place.x - from.x) * x + (place.y - from.y) * y) / lengthSquared;
  const share = Math.min(1, Math.max(0, along));
  return { x: from.x + x * share, y: from.y + y * share };
}

export function nearestPlaceIn(
  hull: ReadonlyArray<ScreenOffset>,
  place: ScreenOffset,
): ScreenOffset {
  const edges = hull.map((to, index) => ({ from: hull.at(index - 1) ?? to, to }));
  if (edges.every(({ from, to }) => turnOf(from, to, place) > 0)) {
    return place;
  }
  function distanceTo({ x, y }: ScreenOffset): number {
    return Math.hypot(x - place.x, y - place.y);
  }
  return edges
    .map(({ from, to }) => nearestOnEdge(from, to, place))
    .reduce((nearest, next) => (distanceTo(next) < distanceTo(nearest) ? next : nearest));
}
