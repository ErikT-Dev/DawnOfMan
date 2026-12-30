import { clamp, layeredNoise, noiseAt, randomInCell } from "../../map/paint/noise.mjs";

const NEIGHBOURS = [-1, 0, 1];

const longCracksAt = (x, y) => {
  const jag = 26 * layeredNoise(x / 38 + 9, y / 38, 4);
  const share = clamp((layeredNoise(x / 330 + 21, y / 330 + 5, 2) - 0.4) * 9);
  const wide = noiseAt((x * 0.9 + y * 0.35 + jag) / 520 + 5, (y - x * 0.3 + jag) / 390 + 80);
  const steep = noiseAt((x * 0.5 - y * 0.8 + jag) / 300 + 90, (y * 0.6 + x * 0.4 + jag) / 520 + 30);
  return Math.max(
    share * Math.max(0, 1 - Math.abs(wide - 0.5) / 0.0042),
    0.7 * (1 - share) * Math.max(0, 1 - Math.abs(steep - 0.5) / 0.005),
  );
};

const nearestTwo = (across, down) => {
  const column = Math.floor(across);
  const row = Math.floor(down);
  const distances = NEIGHBOURS.flatMap((right) =>
    NEIGHBOURS.map((below) => {
      const cellX = column + right;
      const cellY = row + below;
      const [random, other] = randomInCell(cellX, cellY);
      return Math.hypot(cellX + random - across, cellY + other - down);
    }),
  );
  return distances.sort((first, second) => first - second);
};

const netOfCracksAt = (x, y, bend) => {
  const across = (x + 1.3 * bend.x + 34 * layeredNoise(x / 30, y / 30 + 60, 4)) / 250;
  const down = (y + 1.3 * bend.y + 34 * layeredNoise(x / 30 + 80, y / 30, 4)) / 200;
  const [nearest, second] = nearestTwo(across, down);
  const share = clamp((layeredNoise(x / 210 + 51, y / 210 + 15, 3) - 0.4) * 8);
  const width = 0.006 + 0.012 * layeredNoise(x / 90, y / 90 + 33, 2);
  return share * 0.95 * Math.max(0, 1 - (second - nearest) / width);
};

export const crackAt = (x, y, bend) => Math.max(longCracksAt(x, y), netOfCracksAt(x, y, bend));
