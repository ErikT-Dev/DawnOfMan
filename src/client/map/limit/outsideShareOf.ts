import type { ScreenOffset } from "../ScreenOffset";
import type { ScreenSize } from "../ScreenSize";
import { partInside } from "./partInside";

type Outline = ReadonlyArray<ScreenOffset>;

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
