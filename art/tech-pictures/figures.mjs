import { fur } from "./fur.mjs";
import { COAL, CREAM, dots, fill, oval, shaded, spray, stroke, strokes } from "./paint.mjs";
import { limb, placed, within } from "./shapes.mjs";

const PROFILE = "M-26-10C-14-32 22-28 26-4L38 10 29 15 28 26C14 36-10 34-20 24-30 12-32 0-26-10Z";
const PROFILE_HAIR = {
  long: "M24-12C14-42-28-42-42-12-50 8-52 36-66 66-50 70-36 60-30 44-26 28-24 8-12-2 2-10 16-6 24-12Z",
  short: "M24-12C14-42-26-42-38-14-44 4-42 22-30 30-24 20-24 6-12-2 2-10 16-6 24-12Z",
  bun: "M24-12C16-38-10-42-26-32-34-50-62-44-60-24-58-10-46-6-38-10-42 4-40 20-30 30-24 20-24 6-12-2 2-10 16-6 24-12Z",
};
const FRONT_HAIR = {
  long: "M-32 54C-50 0-34-44 0-44S50 0 32 54L20 40 25-4C10-18-10-18-25-4L-20 40Z",
  short: "M-28 12C-38-20-24-42 0-42S38-20 28 12L22-6C10-16-10-16-22-6Z",
  bun: "M-28 12C-38-20-26-36-12-40-18-62 18-62 12-40 26-36 38-20 28 12L22-6C10-16-10-16-22-6Z",
};

const along = (from, to, part) => from.map((value, axis) => value + (to[axis] - value) * part);
const wide = (points, widths, size) => points.map(([x, y], k) => [x, y, widths[k] * size]);
const directionOf = ([fromX, fromY], [toX, toY]) => {
  const length = Math.hypot(toX - fromX, toY - fromY) || 1;
  return [(toX - fromX) / length, (toY - fromY) / length];
};

export const band = (from, to, part, half) => {
  const [x, y] = along(from, to, part);
  const [dx, dy] = directionOf(from, to);
  return [x + dy * half, y - dx * half, -dy * half * 2, dx * half * 2];
};

const fingers = (elbow, hand, size, colour) => {
  const [dx, dy] = directionOf(elbow, hand);
  return strokes(
    [-0.55, 0, 0.55].map((turn) => [
      ...hand,
      (dx * Math.cos(turn) - dy * Math.sin(turn)) * 17 * size,
      (dx * Math.sin(turn) + dy * Math.cos(turn)) * 17 * size,
    ]),
    7 * size,
    colour,
  );
};

export const face = ({ at: [x, y], size, look = 1, turn = 0, isFront = false, ...paints }) => {
  const { skin, light, hair = "long", hairColour = COAL, mark = CREAM, eye = CREAM } = paints;
  const place = (art) => placed(x, y, size, turn, art, look);
  if (isFront) {
    return {
      paint: place(
        fill(FRONT_HAIR[hair], hairColour) +
          shaded(oval(0, 3, 25, 31, skin), spray(0, 10, 18, 20, light, 0.7)) +
          fill("M-27 0C-26-30 26-30 27 0 12-14-12-14-27 0Z", hairColour),
      ),
      lines: place(
        oval(-10, 3, 5.5, 4, eye) +
          oval(10, 3, 5.5, 4, eye) +
          dots(
            [
              [-10, 3],
              [10, 3],
            ],
            2.6,
            COAL,
          ) +
          stroke("M0 6V14M-7 22Q0 25 7 22", 3, COAL) +
          stroke("M-20 13-12 16M20 13 12 16", 3.4, mark),
      ),
    };
  }
  return {
    paint: place(
      shaded(fill(PROFILE, skin), spray(12, 10, 26, 26, light, 0.8)) +
        fill(PROFILE_HAIR[hair], hairColour),
    ),
    lines: place(
      oval(12, 1, 6, 4.6, eye) +
        dots([[14, 1]], 3, COAL) +
        stroke("M17 23 27 21", 3, COAL) +
        stroke("M-6 13 8 16M-5 20 6 23", 3.4, mark),
    ),
  };
};

export const person = ({ size = 1, hip, chest, head, arms = [], legs = [], ...looks }) => {
  const { skin, shade = "#2a120a", light = "#e08a50", mark = CREAM, pelt = "#d8a04c" } = looks;
  const { nearArm = skin, isFront = false, look = 1, skirt = 0.55, seed = 5 } = looks;
  const side = (k) => (isFront ? (k === 0 ? -1 : 1) : 0);
  const shoulder = (k) => [chest[0] + side(k) * 22 * size, chest[1] + 2 * size];
  const thigh = (k) => [hip[0] + side(k) * 13 * size, hip[1]];
  const arm = ([elbow, hand], k, colour) =>
    limb(wide([shoulder(k), elbow, hand], [29, 23, 17], size), colour) +
    fingers(elbow, hand, size, colour);
  const leg = ([knee, ankle, toe], k) =>
    limb(wide([thigh(k), knee, ankle], isFront ? [36, 31, 21] : [50, 38, 22], size), skin) +
    limb(wide([ankle, toe], [21, 13], size), skin);
  const neck = [head[0] - (isFront ? 0 : 6 * look * size), head[1] + 20 * size];
  const trunk =
    limb(wide([hip, along(hip, chest, 0.5), chest], [56, 54, isFront ? 60 : 52], size), skin) +
    limb(wide([chest, neck], [30, 25], size), skin);
  const cloth = legs
    .map(([knee], k) =>
      limb(
        wide([thigh(k), along(thigh(k), knee, skirt)], isFront ? [46, 48] : [60, 54], size),
        pelt,
      ),
    )
    .join("");
  const hair = fur(
    seed,
    40,
    hip[0] - 70 * size,
    hip[1] - 40 * size,
    140 * size,
    110 * size,
    0,
    13 * size,
    3 * size,
    [COAL, "#8a5426"],
  );
  const { paint, lines } = face({ ...looks, skin, light, mark, at: head, size });
  const far = arms.length > 1 && !isFront ? [arms[0]] : [];
  const near = isFront ? arms : arms.slice(-1);
  const limbBands = [
    ...arms.flatMap(([elbow, hand]) =>
      [0.45, 0.65].map((part) => band(elbow, hand, part, 9 * size)),
    ),
    ...legs.flatMap(([knee, ankle]) =>
      [0.5, 0.68].map((part) => band(knee, ankle, part, 12 * size)),
    ),
  ];
  return {
    paint:
      far.map((joints) => arm(joints, 0, skin)).join("") +
      shaded(
        legs.map(leg).join("") + trunk,
        spray(hip[0], hip[1], 60 * size, 60 * size, shade, 0.8) +
          spray(
            chest[0] + look * 14 * size,
            chest[1] + 20 * size,
            34 * size,
            40 * size,
            light,
            0.5,
          ),
      ) +
      cloth +
      paint +
      near.map((joints, k) => arm(joints, k, nearArm)).join(""),
    lines:
      (cloth === "" ? "" : within(cloth, hair)) +
      strokes(limbBands, 3.8 * size, mark) +
      strokes(
        [0.3, 0.44, 0.58].map((part) => band(chest, hip, part, 17 * size)),
        4 * size,
        mark,
      ) +
      dots(
        [-2, -1, 0, 1, 2].map((k) => [neck[0] + k * 9 * size, neck[1] + (16 - k * k * 2.6) * size]),
        4.4 * size,
        mark,
      ) +
      lines,
  };
};

const joined = (figures, part) => figures.map((figure) => figure[part]).join("");
export const painted = (figures) => joined(figures, "paint");
export const lined = (figures) => joined(figures, "lines");

export const turned = ({ paint, lines }, x, y, size, turn, flip = 1) => ({
  paint: placed(x, y, size, turn, paint, flip),
  lines: placed(x, y, size, turn, lines, flip),
});

const armBands = ([elbowX, elbowY], [wristX, wristY], colour) =>
  strokes(
    [0.42, 0.54, 0.66].map((part) => band([wristX, wristY], [elbowX, elbowY], part, 20)),
    6,
    colour,
  );

export const grip = ({
  at: [x, y],
  size = 1,
  turn = 0,
  flip = 1,
  skin,
  light = "#e08a50",
  rim = "#2a0f08",
  mark = CREAM,
  elbow = [-230, 50],
}) => {
  const knuckles = [-33, -11, 11, 33];
  const finger = (level, width, colour) =>
    limb(
      [
        [-14, level, width],
        [16, level - 2, width],
        [31, level + 3, width - 3],
      ],
      colour,
    );
  const thumb = (extra, colour) =>
    limb(
      [
        [-34, -30, 26 + extra],
        [-8, -52, 22 + extra],
        [22, -56, 17 + extra],
      ],
      colour,
    );
  return turned(
    {
      paint:
        shaded(
          limb(
            [
              [...elbow, 74],
              [elbow[0] * 0.55, elbow[1] * 0.5, 62],
              [-46, 2, 48],
            ],
            skin,
          ) + oval(-28, 0, 32, 46, skin),
          spray(-40, -10, 60, 60, light, 0.6),
        ) +
        thumb(6, rim) +
        thumb(0, skin) +
        knuckles.map((level) => finger(level, 27, rim) + finger(level, 20, skin)).join(""),
      lines: armBands(elbow, [-46, 2], mark),
    },
    x,
    y,
    size,
    turn,
    flip,
  );
};

export const openHand = ({
  at: [x, y],
  size = 1,
  turn = 0,
  flip = 1,
  skin,
  light = "#e08a50",
  mark = CREAM,
  long = 220,
}) =>
  turned(
    {
      paint: shaded(
        limb(
          [
            [0, long, 72],
            [0, long / 2, 58],
            [0, -6, 50],
          ],
          skin,
        ) +
          fill("M-27 0-37-46-34-84 34-88 38-46 26 0Z", skin) +
          [
            [-26, -76, -42, -140, 19],
            [-9, -80, -14, -162, 20],
            [10, -80, 14, -158, 20],
            [27, -78, 40, -132, 17],
          ]
            .map(([fromX, fromY, toX, toY, width]) =>
              limb(
                [
                  [fromX, fromY, width + 2],
                  [toX, toY, width - 4],
                ],
                skin,
              ),
            )
            .join("") +
          limb(
            [
              [-20, -22, 32],
              [-54, -48, 24],
              [-74, -84, 16],
            ],
            skin,
          ),
        spray(0, -50, 60, 70, light, 0.6),
      ),
      lines: armBands([0, long], [0, 0], mark),
    },
    x,
    y,
    size,
    turn,
    flip,
  );
