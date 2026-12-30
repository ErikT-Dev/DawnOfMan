import { blurred, over, pictureOf, pixelsOf } from "../finish/surface.mjs";
import { createBrush } from "../paint/brush.mjs";
import { clamp, layeredNoise, mix, scaled, smoothStep } from "../paint/noise.mjs";
import { BORDER } from "./board_shape.mjs";
import { slabReliefOf } from "./slab_relief.mjs";

const RADIUS = 25.5;
const STONE_DARK = [52, 49, 46];
const STONE_LIGHT = [92, 84, 74];
const TAPPED_STONE = [40, 33, 28];
const DASHES = 11;
const RING = { from: 6.8, to: 2.4, brightness: 1.35 };
const SHADOW = { aside: 2.5, down: 4, blur: 3, strength: 0.69 };

const outsideOf = (x, y, offset) => {
  const wave =
    3.4 * (layeredNoise(x / 15 + offset, y / 15, 3) - 0.44) +
    1.6 * (layeredNoise(x / 2.7 + offset, y / 2.7 + 9, 3) - 0.44);
  return Math.hypot(x * 0.97, y * 1.03) - RADIUS + wave;
};

const reliefOf = (x, y, outside, offset) => {
  const rise = clamp(-outside / 16);
  return (
    20 * Math.sqrt(1 - (1 - rise) ** 2) +
    4.2 * layeredNoise(x / 5.4 + offset, y / 4.4, 5) +
    0.75 * layeredNoise(x / 0.8, y / 0.8 + offset, 2)
  );
};

const ringAt = (x, y, outside) => {
  const turn = Math.atan2(y, x) / (2 * Math.PI) + 0.5;
  const gap = smoothStep(0.28, 0.36, Math.abs(((turn * DASHES) % 1) - 0.5));
  const { from, to } = RING;
  return smoothStep(-from, -from + 0.9, outside) * smoothStep(-to, -to - 0.9, outside) * (1 - gap);
};

const stoneAt = ({ x, y, middle, grain, outside }, colour, isTapped) => {
  if (isTapped) {
    const dark = scaled(TAPPED_STONE, 0.7 + 0.8 * middle);
    const ring = scaled(colour, RING.brightness * (0.78 + 0.5 * middle));
    return mix(dark, ring, ringAt(x, y, outside));
  }
  const stone = mix(STONE_DARK, STONE_LIGHT, clamp((middle - 0.3) * 2.3));
  const cover = smoothStep(-1.4, -3.3, outside + 2.8 * (grain - 0.4));
  const chalk = smoothStep(0.14, 0.3, grain) * (0.82 + 0.18 * smoothStep(0.3, 0.5, middle));
  return mix(stone, scaled(colour, 0.78 + 0.5 * middle), cover * chalk);
};

export const paintPebble = (frame, random, colour, isTapped) => {
  const { width, centreX, centreY, scale } = frame;
  const columns = width * scale;
  const offset = random.between(10, 90);
  const { outside, lightAt } = slabReliefOf(frame, (x, y) => outsideOf(x, y, offset), {
    reliefAt: (x, y, rim) => reliefOf(x, y, rim, offset),
    contrast: 0.3,
  });
  const { dab, layers } = createBrush(frame);
  const size = { long: RADIUS, short: RADIUS };
  dab(SHADOW.aside, SHADOW.down, size, "#000", layers.shade);
  const shadow = pixelsOf(blurred(layers.shade, SHADOW.blur * scale));
  return pictureOf(frame, (column, row) => {
    const index = row * columns + column;
    const x = column / scale - centreX;
    const y = row / scale - centreY;
    const grain = layeredNoise(x / 1.1 + offset, y / 0.94, 3);
    const middle = layeredNoise(x / 9.4 + offset, y / 7.5 + 3, 5);
    const rim = outside[index];
    const stone = stoneAt({ x, y, middle, grain, outside: rim }, colour, isTapped);
    const border = smoothStep(-2.8, -2.1, rim + 0.75 * (grain - 0.4)) * 0.95;
    const worn = 1 - 0.45 * smoothStep(-1, -0.1, rim);
    const lit = lightAt(index) * (0.86 + 0.3 * grain) * worn;
    const pebble = {
      rgb: scaled(mix(stone, BORDER, border), lit),
      alpha: smoothStep(0.4, -0.4, rim),
    };
    const alpha = (shadow[index * 4 + 3] / 255) * SHADOW.strength;
    return over(pebble, { rgb: [0, 0, 0], alpha });
  });
};
