import { colour, SOOT } from "../paint/brush.mjs";

const BOLT = [
  [6, -142],
  [-16, -104],
  [8, -92],
  [-20, -46],
  [2, -30],
  [-14, 40],
  [4, 96],
  [-6, 142],
];
const FORK = [
  [8, -92],
  [40, -66],
  [34, -50],
  [62, -32],
];
const FORK_WIDTH = 0.72;
const STROKES = [
  { width: 15, style: colour([188, 160, 210], 1, 0.28) },
  { width: 9.5, style: colour(SOOT) },
  { width: 6, style: colour([224, 176, 66]) },
  { width: 2.4, style: colour([255, 236, 170]) },
];

export const lightning = (brush, { isMirrored }) => {
  const placed = ([x, y]) => [isMirrored ? -x : x, y];
  for (const { width, style } of STROKES) {
    brush.line(BOLT.map(placed), width, style);
    brush.line(FORK.map(placed), width * FORK_WIDTH, style);
  }
};
