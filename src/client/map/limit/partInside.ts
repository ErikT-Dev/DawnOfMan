import type { ScreenOffset } from "../ScreenOffset";

type Outline = ReadonlyArray<ScreenOffset>;

export function partInside(outline: Outline, depthOf: (place: ScreenOffset) => number): Outline {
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
