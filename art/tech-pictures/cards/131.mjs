import { aurochs, ground } from "../background.mjs";
import { person } from "../figures.mjs";
import { blaze, stone } from "../fire_and_stones.mjs";
import {
  dots,
  fill,
  fineLines,
  hand,
  oval,
  pigment,
  shaded,
  spray,
  stroke,
  strokes,
} from "../paint.mjs";
import {
  BLOOD,
  BONE,
  BRIGHT,
  CHALK,
  CLAY,
  COAL,
  CREAM,
  EARTH,
  HIDE,
  OCHRE,
  RED_OCHRE,
  RUST,
  SOOT,
  STRAW,
} from "../palette.mjs";
import { bulk, farHerd, fist, grass, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs, placed } from "../shapes.mjs";

const marksInStone = () => {
  const stone =
    "M392 40C416 14 500 8 540 34 562 70 560 180 566 260 570 320 574 370 570 398L364 400C366 340 372 270 376 200 380 130 376 76 392 40Z";
  const carver = person({
    size: 1.08,
    seed: 12,
    skin: "#1c100b",
    light: "#a4522c",
    shade: COAL,
    pelt: OCHRE,
    hair: "long",
    hip: [142, 262],
    chest: [172, 184],
    head: [204, 116],
    legs: [
      [
        [214, 268],
        [206, 350],
        [240, 360],
      ],
      [
        [160, 356],
        [84, 372],
        [54, 360],
      ],
    ],
    arms: [
      [
        [246, 214],
        [312, 198],
      ],
      [
        [104, 142],
        [118, 62],
      ],
    ],
  });
  const strokesIn = (x, y, turns) => turns.map((dx, k) => [x + k * 17, y, dx, 26]);
  const cups = (x, y, count) => Array.from({ length: count }, (unused, k) => [x + k * 17, y]);
  const moons = (x, y, count) =>
    Array.from({ length: count }, (unused, k) => `M${x + k * 30} ${y}q11 20 22 0`).join("");
  return (
    spray(180, 200, 230, 210, "#e8ac70", 0.8) +
    farHerd([
      ["stag", 40, 92, 0.24],
      ["bison", 292, 52, 0.55, -1],
    ]) +
    hand(40, 214, 0.5, -10, BLOOD) +
    pigment(
      ground(394, EARTH) +
        `<g filter="url(#melt)" opacity=".6">${fill(stone, SOOT, `stroke="${SOOT}" stroke-width="18"`)}</g>` +
        patch(
          stone,
          "#e6d6b6",
          spray(420, 60, 90, 120, CHALK, 0.9) +
            spray(560, 260, 60, 220, "#8a6040", 0.85) +
            spray(470, 410, 130, 50, "#8a6040", 0.8),
        ) +
        carver.paint +
        patch(
          "M92 54C94 30 124 20 144 32 158 44 154 68 138 76 116 80 96 74 92 54Z",
          "#8a7a68",
          spray(116, 38, 26, 18, CREAM, 0.9),
        ) +
        limb(
          [
            [300, 204, 13],
            [336, 192, 12],
            [380, 178, 6],
          ],
          CHALK,
        ),
    ) +
    fineLines(
      carver.lines +
        strokes(
          [
            ...strokesIn(414, 52, [2, -2, 3]),
            ...strokesIn(492, 50, [-9, -9]),
            ...strokesIn(406, 164, [1, -2]),
            ...strokesIn(478, 214, [2, -3, 2, -1]),
            ...strokesIn(404, 274, [-9, -8, -10]),
            ...strokesIn(404, 330, [2, -1, 2, 0]),
          ],
          6.5,
          BLOOD,
        ) +
        dots(
          [
            ...cups(414, 108, 4),
            ...cups(414, 236, 3),
            ...cups(480, 290, 4),
            [512, 58],
            [529, 72],
            [490, 334],
            [507, 350],
            [524, 334],
            [541, 350],
          ],
          5.6,
          SOOT,
        ) +
        stroke(moons(488, 104, 2) + moons(456, 168, 3), 6, BLOOD) +
        dots(
          [
            [366, 160],
            [352, 146],
            [372, 138],
            [344, 168],
            [360, 206],
            [346, 222],
            [356, 246],
            [334, 262],
            [350, 284],
          ],
          4,
          CHALK,
        ) +
        stroke("M330 158 316 146M338 144 330 128M326 178 308 172", 3.6, CHALK) +
        fill("M296 394 312 380 326 394ZM336 396 346 384 358 396Z", CHALK) +
        grass(9, 398, EARTH),
    )
  );
};

const squaresOfPebbles = () => {
  const square = (x, y, turn, side, count, colour, light, pebble, flip = 1) => {
    const step = side / count;
    return placed(
      x,
      y,
      1,
      turn,
      patch(
        `M0 0H${side}V${side}H0Z`,
        colour,
        spray(side * 0.3, side * 0.25, side * 0.6, side * 0.5, light, 0.9),
      ) +
        Array.from({ length: count * count }, (unused, k) =>
          shaded(
            oval(
              step * ((k % count) + 0.5),
              step * (Math.floor(k / count) + 0.5),
              step * 0.33,
              step * 0.29,
              pebble,
            ),
            spray(
              step * ((k % count) + 0.4),
              step * (Math.floor(k / count) + 0.38),
              step * 0.3,
              step * 0.24,
              CHALK,
              0.8,
            ),
          ),
        ).join(""),
      flip,
    );
  };
  const helper = fist({
    at: [486, 300],
    size: 0.74,
    flip: -1,
    turn: 14,
    skin: RUST,
    light: STRAW,
    shade: BLOOD,
    elbow: [-230, 60],
  });
  return (
    spray(290, 200, 320, 210, "#f0dcae", 0.5) +
    hand(48, 352, 0.52, -10, BLOOD) +
    farHerd([
      ["stag", 536, 66, 0.26, -1],
      ["bison", 78, 66, 0.6],
    ]) +
    pigment(
      square(118, 144, 0, 102, 3, BLOOD, RUST, CREAM) +
        square(220, 246, 0, 138, 4, OCHRE, STRAW, COAL) +
        square(220, 144, -36.4, 172, 5, SOOT, HIDE, STRAW) +
        patch("M220 144 358 246H220Z", RED_OCHRE, spray(250, 210, 50, 40, RUST, 1)) +
        shaded(oval(446, 288, 23, 20, CREAM), spray(438, 280, 18, 14, CHALK, 1)) +
        helper.paint +
        [
          [424, 346, SOOT],
          [462, 376, HIDE],
          [502, 366, COAL],
          [404, 384, BLOOD],
          [544, 386, SOOT],
        ]
          .map(([x, y, colour]) =>
            shaded(oval(x, y, 15, 12, colour), spray(x - 4, y - 5, 12, 8, CLAY, 0.9)),
          )
          .join("") +
        limb(
          [
            [30, 214, 8],
            [66, 250, 8],
            [44, 290, 8],
            [96, 318, 8],
            [150, 296, 8],
            [184, 330, 8],
            [150, 372, 8],
          ],
          CLAY,
        ) +
        [
          [52, 236],
          [50, 274],
          [96, 318],
          [156, 298],
          [172, 352],
        ]
          .map(([x, y]) => shaded(oval(x, y, 11, 10, HIDE)))
          .join(""),
    ) +
    fineLines(
      helper.lines +
        dots(
          [
            [400, 34],
            [424, 24],
            [450, 20],
            [240, 30],
            [210, 44],
            [184, 62],
          ],
          5,
          BLOOD,
        ),
    )
  );
};

const shelvesOfRolls = () => {
  const roll = (x, y, colour, light, ribbon) =>
    limb(
      [
        [x - 40, y, 29],
        [x + 40, y, 29],
      ],
      colour,
    ) +
    spray(x - 10, y - 8, 46, 9, light, 1) +
    limb(
      [
        [x, y - 11, 9],
        [x, y + 11, 9],
      ],
      ribbon,
    ) +
    shaded(oval(x + 45, y, 9, 13, HIDE)) +
    shaded(oval(x + 45, y, 4, 6, COAL));
  const looks = [
    [CREAM, CHALK, BLOOD],
    [OCHRE, CHALK, SOOT],
    [BONE, CHALK, RED_OCHRE],
    [CLAY, STRAW, CREAM],
  ];
  const pile = (x, y, k) =>
    roll(x - 1, y - 26, ...looks[(k + 1) % 4]) +
    roll(x - 52, y, ...looks[k % 4]) +
    roll(x + 52, y, ...looks[(k + 2) % 4]);
  const reader = inPose("standing", {
    at: [506, 262],
    size: 1,
    look: -1,
    skin: COAL,
    light: HIDE,
    pelt: CREAM,
    hair: "bun",
    arms: [
      [
        [34, -40],
        [74, -62],
      ],
      [
        [30, -36],
        [74, -28],
      ],
    ],
  });
  return (
    spray(490, 120, 170, 160, "#c98a2e", 0.7) +
    hand(566, 42, 0.46, 10, OCHRE) +
    pigment(
      patch("M-10 14H404V384H-10Z", EARTH, spray(200, 200, 230, 200, COAL, 0.95)) +
        patch("M-10 384C150 376 440 378 610 386V420H-10Z", SOOT) +
        limbs(
          [
            [
              [-10, 118, 19],
              [404, 118, 19],
            ],
            [
              [-10, 214, 19],
              [404, 214, 19],
            ],
            [
              [-10, 310, 19],
              [404, 310, 19],
            ],
            [
              [-10, 392, 17],
              [404, 392, 17],
            ],
            [
              [-10, 14, 19],
              [410, 14, 19],
            ],
          ],
          HIDE,
        ) +
        limbs(
          [
            [
              [404, 14, 21],
              [404, 392, 21],
            ],
          ],
          CLAY,
        ) +
        pile(98, 95, 0) +
        pile(298, 95, 2) +
        pile(98, 191, 1) +
        pile(298, 191, 3) +
        pile(98, 287, 2) +
        pile(298, 287, 0) +
        pile(98, 370, 3) +
        pile(298, 370, 1) +
        reader.paint +
        bulk(
          [
            [
              [424, 178, 26],
              [424, 216, 60],
              [430, 262, 26],
            ],
          ],
          CREAM,
          { light: CHALK, shade: CLAY },
        ) +
        limbs(
          [
            [
              [396, 180, 15],
              [458, 176, 15],
            ],
            [
              [400, 262, 15],
              [460, 260, 15],
            ],
          ],
          STRAW,
        ) +
        limb(
          [
            [568, 178, 7],
            [568, 386, 9],
          ],
          HIDE,
        ) +
        patch(
          "M538 168H596C592 188 576 194 568 194S542 188 538 168Z",
          BRIGHT,
          spray(556, 172, 22, 12, CHALK, 1),
        ) +
        blaze(568, 170, 0.5),
    ) +
    fineLines(
      reader.lines +
        dots(
          [
            [404, 40],
            [404, 90],
            [404, 160],
            [404, 250],
            [404, 340],
          ],
          4.5,
          SOOT,
        ) +
        aurochs(426, 220, 0.44, BLOOD),
    )
  );
};

export const TECHS = {
  Alphabet: { seed: 392, draw: marksInStone },
  Mathematics: { seed: 393, draw: squaresOfPebbles },
  Library: { seed: 394, draw: shelvesOfRolls },
};
