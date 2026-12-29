const HEAD_OF_CLUB = [
  [-7, -5],
  [-2, -9],
  [5, -8],
  [8.5, -2],
  [7, 5],
  [1, 7.5],
  [-6, 5],
  [-9, 0],
];

const clubHeadAt = (middleX, middleY) => HEAD_OF_CLUB.map(([x, y]) => [middleX + x, middleY + y]);

export const STANDING = {
  sunkBy: 0,
  lowestHem: 0,
  outlineBrightness: 1,
  shadowLength: 21,
  legBehind: [
    [-1, -40, 8],
    [-7, -24, 8],
    [-12, -12, 4.6],
    [-19, 1, 3],
    [-15, 2, 2.4],
  ],
  legInFront: [
    [2, -40, 8.6],
    [11, -26, 7.6],
    [10, -13, 4.8],
    [13, 1, 3],
    [18, 2, 2.4],
  ],
  isLegOverRobe: false,
  reachingArm: [
    [4, -66, 5.4],
    [13, -58, 4],
    [21, -62, 3],
  ],
  spear: [
    [25, 0],
    [19, -112],
  ],
  club: {
    handle: [
      [19, -60],
      [33, -92],
    ],
    head: clubHeadAt(34, -95),
    middle: [34, -95],
    strap: [
      [27, -88],
      [37, -86],
    ],
  },
  axe: {
    handle: [
      [-20, -46],
      [-31, -92],
    ],
    head: [
      [-26, -89],
      [-37, -95],
      [-46, -94],
      [-47, -80],
      [-38, -80],
      [-26, -82],
    ],
    middle: [-36, -86],
  },
  shield: [13, -50],
};

export const SITTING = {
  sunkBy: 25,
  lowestHem: -4,
  outlineBrightness: 0.72,
  shadowLength: 27,
  legBehind: [
    [-3, -13, 8],
    [9, -21, 8],
    [13, -3, 5],
    [18, -1, 2.6],
  ],
  legInFront: [
    [0, -9, 8.6],
    [16, -13, 7.6],
    [20, -1, 4.6],
    [27, 1, 2.6],
  ],
  isLegOverRobe: true,
  reachingArm: [
    [4, -41, 5.4],
    [13, -31, 4],
    [21, -34, 3],
  ],
  spear: [
    [27, 4],
    [23, -88],
  ],
  club: {
    handle: [
      [20, -35],
      [30, -8],
    ],
    head: clubHeadAt(31, -5),
    middle: [31, -5],
    strap: [
      [26, -13],
      [34, -10],
    ],
  },
  axe: {
    handle: [
      [-20, -21],
      [-26, -1],
    ],
    head: [
      [-22, -11],
      [-34, -15],
      [-44, -12],
      [-43, 0],
      [-34, -1],
      [-24, -4],
    ],
    middle: [-33, -7],
  },
  shield: [12, -17],
};
