import { CAMERA_TILT } from "../CAMERA_TILT";
import { fittedScaleOf } from "../fittedScaleOf";
import { FOG_HEXES } from "../FOG_HEXES";
import type { ScreenSize } from "../ScreenSize";
import { WHOLE_FOG_MARGIN } from "../WHOLE_FOG_MARGIN";
import { MAP_OUTLINE } from "./MAP_OUTLINE";
import type { ShownMap } from "./ShownMap";

export function shownMapOf(zoom: number, room: ScreenSize): ShownMap {
  const scale = fittedScaleOf(FOG_HEXES, WHOLE_FOG_MARGIN, CAMERA_TILT, room) * zoom;
  const outline = MAP_OUTLINE.map(([x, z]) => ({
    x: x * scale,
    y: z * scale * Math.cos(CAMERA_TILT),
  }));
  return { outline, scale, room };
}
