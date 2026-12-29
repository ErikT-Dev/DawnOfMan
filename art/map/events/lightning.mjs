import { colour, SOOT } from "../paint/brush.mjs";

const SHAPES = [
  {
    bolt: [
      [6, -142],
      [-16, -104],
      [8, -92],
      [-20, -46],
      [2, -30],
      [-14, 40],
      [4, 96],
      [-6, 142],
    ],
    forks: [
      [
        [8, -92],
        [40, -66],
        [34, -50],
        [62, -32],
      ],
    ],
  },
  {
    bolt: [
      [-6, -146],
      [12, -112],
      [-8, -88],
      [20, -62],
      [10, -44],
      [30, -16],
      [14, 44],
      [26, 100],
      [16, 134],
    ],
    forks: [
      [
        [-8, -88],
        [-34, -70],
        [-28, -54],
        [-56, -30],
      ],
      [
        [20, -62],
        [46, -52],
        [58, -30],
      ],
    ],
  },
  {
    bolt: [
      [34, -122],
      [10, -96],
      [28, -80],
      [-12, -56],
      [-2, -42],
      [-44, -14],
      [-28, 46],
      [-42, 106],
    ],
    forks: [
      [
        [-12, -56],
        [-46, -58],
        [-56, -42],
        [-84, -34],
      ],
    ],
  },
];
const FORK_WIDTH = 0.72;
const STROKES = [
  { width: 15, style: colour([188, 160, 210], 1, 0.28) },
  { width: 9.5, style: colour(SOOT) },
  { width: 6, style: colour([224, 176, 66]) },
  { width: 2.4, style: colour([255, 236, 170]) },
];

export const lightning = (brush, { shape, x, isMirrored }) => {
  const { bolt, forks } = SHAPES[shape];
  const placed = ([across, down]) => [x + (isMirrored ? -across : across), down];
  for (const { width, style } of STROKES) {
    brush.line(bolt.map(placed), width, style);
    forks.forEach((fork) => brush.line(fork.map(placed), width * FORK_WIDTH, style));
  }
};
