import { blurred, over, pictureOf, pixelsOf } from "../finish/surface.mjs";
import { createBrush } from "../paint/brush.mjs";
import { clamp, layeredNoise, mix, scaled, smoothStep } from "../paint/noise.mjs";
import { BORDER } from "./board_shape.mjs";
import { slabReliefOf } from "./slab_relief.mjs";

const HALF_WIDTH = 106;
const HALF_HEIGHT = 27;
const CORNER = 22;
const PALE_EDGE = [255, 240, 190];
const SHADOW = { aside: 2, down: 4, blur: 3, strength: 0.69 };

export const LABELS = {
  gold: { paint: [250, 200, 88], hasPaleEdge: false },
  pale: { paint: [244, 230, 196], hasPaleEdge: false },
  closed: { paint: [82, 70, 60], hasPaleEdge: false },
  "easy-going": { paint: [226, 234, 238], hasPaleEdge: false },
  plenty: { paint: [158, 212, 90], hasPaleEdge: false },
  action: { paint: [236, 146, 48], hasPaleEdge: true },
};

const outsideOf = (x, y, offset) => {
  const across = Math.abs(x) - (HALF_WIDTH - CORNER);
  const down = Math.abs(y) - (HALF_HEIGHT - CORNER);
  const outside =
    Math.hypot(Math.max(across, 0), Math.max(down, 0)) + Math.min(Math.max(across, down), 0);
  const wave =
    13 * (layeredNoise(x / 32 + offset, y / 32 + 5, 3) - 0.44) +
    6 * (layeredNoise(x / 5.7 + offset, y / 5.7 + 9, 3) - 0.44);
  return outside - CORNER + wave * 0.5;
};

const reliefOf = (x, y, outside, offset) => {
  const rise = clamp(-outside / 4);
  return (
    5 * Math.sqrt(1 - (1 - rise) ** 2) +
    5 * layeredNoise(x / 11.3 + offset, y / 9.3, 5) +
    1.6 * layeredNoise(x / 1.7, y / 1.7 + offset, 2)
  );
};

const shadowOf = (frame) => {
  const { layers } = createBrush(frame);
  const left = -HALF_WIDTH + SHADOW.aside;
  const top = -HALF_HEIGHT + SHADOW.down;
  layers.shade.beginPath();
  layers.shade.roundRect(left, top, 2 * HALF_WIDTH, 2 * HALF_HEIGHT, CORNER);
  layers.shade.fill();
  return pixelsOf(blurred(layers.shade, SHADOW.blur * frame.scale));
};

export const paintLabel = (frame, random, { paint, hasPaleEdge }) => {
  const { width, centreX, centreY, scale } = frame;
  const columns = width * scale;
  const offset = random.between(10, 90);
  const { outside, lightAt } = slabReliefOf(frame, (x, y) => outsideOf(x, y, offset), {
    reliefAt: (x, y, rim) => reliefOf(x, y, rim, offset),
    contrast: 0.42,
  });
  const shadow = shadowOf(frame);
  return pictureOf(frame, (column, row) => {
    const index = row * columns + column;
    const x = column / scale - centreX;
    const y = row / scale - centreY;
    const grain = layeredNoise(x / 2.3 + offset, y / 2 + 50, 3);
    const middle = layeredNoise(x / 20 + offset, y / 16 + 3, 5);
    const rim = outside[index];
    const paleEdge = hasPaleEdge ? smoothStep(-10, -8, rim) * 0.95 : 0;
    const border = smoothStep(-5.2, -3.8, rim + 1.6 * (grain - 0.4)) * 0.95;
    const face = mix(scaled(paint, 0.66 + 0.62 * middle), PALE_EDGE, paleEdge);
    const worn = 1 - 0.45 * smoothStep(-2.2, -0.2, rim);
    const label = {
      rgb: scaled(mix(face, BORDER, border), lightAt(index) * (0.86 + 0.3 * grain) * worn),
      alpha: smoothStep(0.5, -0.5, rim),
    };
    const alpha = (shadow[index * 4 + 3] / 255) * SHADOW.strength;
    return over(label, { rgb: [0, 0, 0], alpha });
  });
};
