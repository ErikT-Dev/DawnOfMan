import type { ScreenOffset } from "../ScreenOffset";
import type { ScreenSize } from "../ScreenSize";

type Outline = ReadonlyArray<ScreenOffset>;

function partInside(outline: Outline, depthOf: (place: ScreenOffset) => number): Outline {
  return outline.flatMap((place, index) => {
    const before = outline.at(index - 1) ?? place;
    const depth = depthOf(place);
    const depthBefore = depthOf(before);
    const kept = depth >= 0 ? [place] : [];
    if (depth >= 0 === depthBefore >= 0) {
      return kept;
    }
    const share = depthBefore / (depthBefore - depth);
    const crossing = {
      x: before.x + (place.x - before.x) * share,
      y: before.y + (place.y - before.y) * share,
    };
    return [crossing, ...kept];
  });
}

function areaOf(outline: Outline): number {
  const doubled = outline.reduce((sum, place, index) => {
    const before = outline.at(index - 1) ?? place;
    return sum + before.x * place.y - place.x * before.y;
  }, 0);
  return Math.abs(doubled) / 2;
}

export function outsideShareOf(
  mapOutline: Outline,
  pan: ScreenOffset,
  { width, height }: ScreenSize,
): number {
  const moved = mapOutline.map(({ x, y }) => ({ x: x + pan.x, y: y + pan.y }));
  const sides: ReadonlyArray<(place: ScreenOffset) => number> = [
    ({ x }) => width / 2 - x,
    ({ x }) => width / 2 + x,
    ({ y }) => height / 2 - y,
    ({ y }) => height / 2 + y,
  ];
  return 1 - areaOf(sides.reduce(partInside, moved)) / (width * height);
}
