import { smoothStep } from "../paint/noise.mjs";
import {
  blurred,
  createLight,
  createWornPicker,
  grainAt,
  middleAt,
  over,
  pictureOf,
  pixelsOf,
} from "./surface.mjs";

const WARMTH = [1.06, 1.01, 0.93];
const FIRELIGHT = { stronger: [0.62, 0.3, 0.06], added: [15, 6, 1] };
const SHADOW_DEPTH = 0.62;
const NOTHING = { rgb: [0, 0, 0], alpha: 0 };

const underShadow = ({ rgb, alpha }, dark) =>
  over({ rgb: [0, 0, 0], alpha: dark * SHADOW_DEPTH }, { rgb, alpha });

const chalked = ({ rgb, alpha }, grain, light) => ({
  rgb: rgb.map((value) => value * (0.76 + 0.5 * grain) * (0.62 + 0.38 * light)),
  alpha: grain < 0.27 ? alpha * smoothStep(0.17, 0.27, grain) * 0.45 + alpha * 0.55 : alpha,
});

const lit = (rgb, fire, warmth) =>
  rgb.map(
    (value, index) =>
      (value * (1 + fire * FIRELIGHT.stronger[index]) + fire * FIRELIGHT.added[index]) *
      warmth[index],
  );

export const finishPainting = (
  brush,
  { offset, groundAt = () => NOTHING, shadowReach, thingReach = () => 1, warmth = WARMTH },
) => {
  const { frame, layers } = brush;
  const { width, scale, centreX, centreY } = frame;
  const lightAt = createLight(frame, offset);
  const thingAt = createWornPicker(pixelsOf(layers.things), frame, offset);
  const shade = pixelsOf(blurred(layers.shade, 5 * scale));
  const glow = pixelsOf(layers.glow);
  const pools = pixelsOf(layers.pools);
  return pictureOf(frame, (column, row) => {
    const index = (row * width * scale + column) * 4 + 3;
    const x = column / scale + offset.x;
    const y = row / scale + offset.y;
    const place = {
      x: column / scale - centreX,
      y: row / scale - centreY,
      noiseX: x,
      noiseY: y,
      grain: grainAt(x, y),
      middle: middleAt(x, y),
      light: lightAt(column, row),
      pool: pools[index] / 255,
      poolAbove: pools[Math.max(3, index - 6 * scale * width * scale * 4)] / 255,
    };
    const ground = groundAt(place);
    const dark = (shade[index] / 255) * shadowReach(place);
    const thing = chalked(thingAt(column, row), place.grain, place.light);
    const kept = { rgb: thing.rgb, alpha: thing.alpha * thingReach(place) };
    const painted = over(kept, underShadow(ground, dark));
    return { rgb: lit(painted.rgb, glow[index] / 255, warmth), alpha: painted.alpha };
  });
};
