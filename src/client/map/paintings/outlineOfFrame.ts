import type { PaintingFrame } from "./PaintingFrame";
import type { PaintingOutline } from "./PaintingOutline";

export function outlineOfFrame({ width, height, pointX, pointY }: PaintingFrame): PaintingOutline {
  const [left, right] = [-pointX, width - pointX];
  const [top, bottom] = [-pointY, height - pointY];
  return [
    [left, top],
    [left, bottom],
    [right, bottom],
    [right, top],
  ];
}
