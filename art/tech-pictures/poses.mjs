import { person } from "./figures.mjs";

const POSES = {
  sitting: {
    chest: [8, -72],
    head: [22, -130],
    legs: [
      [
        [62, -22],
        [54, 44],
        [80, 50],
      ],
      [
        [56, 10],
        [16, 44],
        [46, 52],
      ],
    ],
  },
  standing: {
    chest: [6, -80],
    head: [20, -145],
    legs: [
      [
        [-18, 64],
        [-22, 132],
        [4, 142],
      ],
      [
        [18, 64],
        [20, 132],
        [44, 142],
      ],
    ],
  },
  front: {
    chest: [0, -80],
    head: [0, -148],
    legs: [
      [
        [-18, 64],
        [-20, 132],
        [-38, 140],
      ],
      [
        [18, 64],
        [20, 132],
        [38, 140],
      ],
    ],
  },
  running: {
    chest: [26, -74],
    head: [56, -134],
    legs: [
      [
        [-26, 60],
        [-92, 88],
        [-104, 110],
      ],
      [
        [62, 22],
        [52, 92],
        [80, 100],
      ],
    ],
  },
  kneeling: {
    chest: [12, -76],
    head: [32, -138],
    legs: [
      [
        [58, 6],
        [52, 70],
        [80, 78],
      ],
      [
        [14, 66],
        [-52, 76],
        [-72, 80],
      ],
    ],
  },
};

export const inPose = (pose, { at: [x, y], size = 1, look = 1, arms = [], ...looks }) => {
  const { chest, head, legs, ...paints } = { ...POSES[pose], ...looks };
  const place = ([dx, dy]) => [x + dx * look * size, y + dy * size];
  return person({
    ...paints,
    size,
    look,
    isFront: pose === "front",
    hip: [x, y],
    chest: place(chest),
    head: place(head),
    arms: arms.map((joints) => joints.map(place)),
    legs: legs.map((joints) => joints.map(place)),
  });
};
