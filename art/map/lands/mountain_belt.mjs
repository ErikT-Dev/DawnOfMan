import { keptInside, varied } from "../paint/scatter.mjs";
import { crag } from "./rocks.mjs";

const ROCK = [122, 116, 110];

const PEAKS = [
  [-66, -34, 132, 104],
  [58, -42, 150, 122],
  [112, 22, 88, 72],
  [-6, 24, 158, 134],
  [-104, 40, 96, 78],
  [70, 84, 116, 88],
  [-46, 98, 108, 70],
];
const PEAKS_AROUND_A_CLEARING = [
  [-124, -2, 62, 58],
  [124, -6, 62, 60],
  [-112, 50, 78, 58],
  [114, 48, 76, 62],
  [-52, 104, 92, 48],
  [48, 108, 96, 50],
];

export const mountainBelt = {
  ground: { dark: [56, 52, 48], light: [98, 90, 80], patches: null },
  thingsOf: (random, { isCleared, isMirrored }) =>
    varied(random, isMirrored, isCleared ? PEAKS_AROUND_A_CLEARING : PEAKS)
      .map(keptInside)
      .map((place) => ({
        y: place.y,
        spot: place,
        draw: (brush) => crag(brush, place.random, { ...place, rgb: ROCK, isSnowy: true }),
      })),
};
