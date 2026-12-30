import { clamp, layeredNoise, mix, smoothStep } from "../../map/paint/noise.mjs";
import { WALL_SIZE } from "../WALL_SIZE.mjs";
import { crackAt } from "./cracks.mjs";

const { width, height } = WALL_SIZE;

export const createRock = () => {
  const heights = new Float32Array(width * height);
  const grains = new Float32Array(width * height);
  const cracks = new Float32Array(width * height);
  for (let index = 0; index < heights.length; index++) {
    const x = index % width;
    const y = Math.floor(index / width);
    const bend = {
      x: 70 * layeredNoise(x / 260, y / 260 + 40, 3),
      y: 70 * layeredNoise(x / 260 + 60, y / 260, 3),
    };
    const broad = layeredNoise((x + bend.x) / 420, (y + bend.y) / 300, 3);
    const fine = layeredNoise((x + bend.x) / 46, (y + bend.y) / 34, 6);
    grains[index] = layeredNoise(x / 7, y / 6, 3);
    cracks[index] = crackAt(x, y, bend);
    heights[index] = 170 * broad + 26 * fine + 3.2 * grains[index] - 7 * cracks[index];
  }
  return { heights, grains, cracks };
};

export const slopeAt = (heights, x, y) => {
  const row = y * width;
  const right = heights[row + Math.min(width - 1, x + 1)];
  const left = heights[row + Math.max(0, x - 1)];
  const below = heights[Math.min(height - 1, y + 1) * width + x];
  const above = heights[Math.max(0, y - 1) * width + x];
  return { x: (right - left) / 2, y: (below - above) / 2 };
};

const patchesAt = (x, y, patchiness) => {
  const bend = 60 * layeredNoise(x / 180 + 14, y / 180 + 90, 3);
  const spread = 1 / 2.7;
  const tone = layeredNoise((x + bend) / 300 + 120, (y + bend) / 210 + 44, 5);
  const hue = layeredNoise((x - bend) / 380 + 200, (y + bend) / 300 + 150, 4);
  const spot = layeredNoise((x + bend) / 95 + 31, (y - bend) / 75 + 77, 5);
  const greener = smoothStep(0.3, 0.3 + spread, hue);
  const lightness =
    1.35 * smoothStep(0.3, 0.3 + spread, tone) + 0.5 * smoothStep(0.34, 0.34 + 1 / 3.4, spot);
  const brightness = 1 + patchiness * (lightness - 0.85);
  return [1.06 - 0.14 * greener, 0.96 + 0.09 * greener, 1.02 - 0.03 * greener].map(
    (share) => share * brightness,
  );
};

export const rockColourAt = (x, y, { rock, patchiness }) => {
  const [dark, middle, light] = rock;
  const share = 2 * clamp((layeredNoise(x / 210 + 33, y / 170 + 12, 5) - 0.3) * 2.2);
  const colour = share < 1 ? mix(dark, middle, share) : mix(middle, light, share - 1);
  if (patchiness === 0) {
    return colour;
  }
  const patches = patchesAt(x, y, patchiness);
  return colour.map((value, index) => value * patches[index]);
};
