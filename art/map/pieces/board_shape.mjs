import { blurred, pixelsOf } from "../finish/surface.mjs";
import { clamp, layeredNoise } from "../paint/noise.mjs";
import { slabReliefOf } from "./slab_relief.mjs";

const HALF_WIDTH = 95;
const HALF_HEIGHT = 56;
const CORNER = 15;
const SHADOW = { aside: 3, down: 5, blur: 4, strength: 0.69 };

export const BORDER = [38, 22, 13];

const outsideOf = (x, y, offset) => {
  const across = Math.abs(x) - (HALF_WIDTH - CORNER);
  const down = Math.abs(y) - (HALF_HEIGHT - CORNER);
  const outside =
    Math.hypot(Math.max(across, 0), Math.max(down, 0)) + Math.min(Math.max(across, down), 0);
  const wave =
    13 * (layeredNoise(x / 32 + offset, y / 32 + 5, 3) - 0.44) +
    6 * (layeredNoise(x / 5.7 + offset, y / 5.7 + 9, 3) - 0.44);
  return outside - CORNER + wave * 0.8;
};

const reliefOf = (x, y, outside, offset) => {
  const rise = clamp(-outside / 4);
  return (
    5 * Math.sqrt(1 - (1 - rise) ** 2) +
    5 * layeredNoise(x / 11.3 + offset, y / 9.3, 5) +
    1.6 * layeredNoise(x / 1.7, y / 1.7 + offset, 2)
  );
};

export const boardShapeOf = (frame, offset, lowered = 0) =>
  slabReliefOf(frame, (x, y) => outsideOf(x, y - lowered, offset), {
    reliefAt: (x, y, outside) => reliefOf(x, y - lowered, outside, offset),
    contrast: 0.42,
  });

export const boardOffsetOf = (random) => random.between(10, 90);

export const castShadowOf = ({ scale }, { layers }, lowered) => {
  const top = -HALF_HEIGHT + SHADOW.down + lowered;
  layers.shade.fillRect(-HALF_WIDTH + SHADOW.aside, top, 2 * HALF_WIDTH, 2 * HALF_HEIGHT);
  const shadow = pixelsOf(blurred(layers.shade, SHADOW.blur * scale));
  return (index) => ({ rgb: [0, 0, 0], alpha: (shadow[index * 4 + 3] / 255) * SHADOW.strength });
};
