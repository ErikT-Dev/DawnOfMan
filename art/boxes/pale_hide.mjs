import { createTiledNoise } from "../button-panels/tiled_noise.mjs";
import { clamp, mix, scaled } from "../map/paint/noise.mjs";

export const PALE_HIDE = { width: 640, height: 640 };

const DEEP = [230, 210, 171];
const LIGHT = [237, 218, 181];
const WRINKLES = [
  { across: 5, down: 4, seed: 17 },
  { across: 4, down: 6, seed: 96 },
];
const WRINKLE_WIDTH = 0.03;

const noiseAt = createTiledNoise(PALE_HIDE);

const wrinkleAt = (x, y, { across, down, seed }) =>
  clamp(1 - Math.abs(noiseAt(x, y, { across, down, octaves: 4, seed }) - 0.5) / WRINKLE_WIDTH);

const heightAt = (x, y) =>
  12 * noiseAt(x, y, { across: 4, down: 3, octaves: 4, seed: 8 }) +
  2.2 * noiseAt(x, y, { across: 90, down: 90, octaves: 2, seed: 3 }) -
  WRINKLES.reduce((depth, wrinkle) => depth + 1.2 * wrinkleAt(x, y, wrinkle), 0);

export const paleHideColourAt = (x, y) => {
  const slope =
    0.5 * (heightAt(x + 1, y) - heightAt(x - 1, y)) +
    0.9 * (heightAt(x, y + 1) - heightAt(x, y - 1));
  const lit = 1 + 0.06 * Math.max(-1.2, Math.min(1.2, slope));
  const tone = noiseAt(x, y, { across: 3, down: 3, octaves: 5, seed: 40 });
  return { rgb: scaled(mix(DEEP, LIGHT, clamp((tone - 0.25) * 2)), lit), alpha: 1 };
};
