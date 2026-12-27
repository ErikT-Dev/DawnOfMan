import { COAL, CREAM, dots, fill, shaded, stroke } from "./paint.mjs";
import { limb, limbs, placed } from "./shapes.mjs";

export const rimmed = (points, colour, rim = "#1c0a06", extra = 8) =>
  limb(
    points.map(([x, y, width]) => [x, y, width + extra]),
    rim,
  ) + limb(points, colour);

export const rimmedLimbs = (list, colour, rim = "#1c0a06", extra = 8) =>
  limbs(
    list.map((points) => points.map(([x, y, width]) => [x, y, width + extra])),
    rim,
  ) + limbs(list, colour);

export const inked = (outline, colour, light = "", width = 7, rim = COAL) =>
  shaded(fill(outline, colour, `stroke="${rim}" stroke-width="${width}"`), light);

export const fish = (x, y, size, turn, colour, marks = CREAM, flip = 1) =>
  placed(
    x,
    y,
    size,
    turn,
    fill("M-44 0C-24-22 14-24 40 0 14 24-24 22-44 0ZM-36 0-66-20-58 0-66 20Z", colour) +
      stroke("M-14-12V12M2-14V14", 4, marks) +
      dots([[24, -4]], 3.4, marks),
    flip,
  );

export const posed = ({ at: [x, y], size = 1, turn = 0, look = 1, skin, pelt, ...joints }) => {
  const { hip = [0, 0], chest = [2, -30], head = [5, -51], arms = [], legs = [] } = joints;
  const hair = joints.hair ?? COAL;
  return placed(
    x,
    y,
    size,
    turn,
    limbs(
      [
        ...legs.map(([knee, foot]) => [
          [...hip, 14],
          [...knee, 11],
          [...foot, 7],
        ]),
        [
          [...hip, 17],
          [...chest, 19],
        ],
        [
          [...chest, 9],
          [...head, 9],
        ],
      ],
      skin,
    ) +
      limb(
        [
          [hip[0], hip[1] - 6, 19],
          [hip[0], hip[1] + 8, 23],
        ],
        pelt,
      ) +
      limbs(
        arms.map(([elbow, wrist]) => [
          [chest[0], chest[1] + 2, 9],
          [...elbow, 8],
          [...wrist, 6],
        ]),
        skin,
      ) +
      `<circle cx="${head[0]}" cy="${head[1]}" r="9.500" fill="${skin}"/>` +
      placed(
        head[0],
        head[1],
        1,
        0,
        fill("M9-6C2-15-12-12-12 1-13 8-15 11-18 14-8 13-4 6-3-2Z", hair),
      ),
    look,
  );
};

export const RUNNING = {
  chest: [8, -29],
  head: [15, -49],
  legs: [
    [
      [18, 12],
      [12, 34],
    ],
    [
      [-8, 18],
      [-28, 28],
    ],
  ],
};
export const STANDING = {
  legs: [
    [
      [-6, 18],
      [-9, 40],
    ],
    [
      [7, 18],
      [8, 40],
    ],
  ],
};
