import { ground, stagAt, bison, villager } from "../background.mjs";
import { person } from "../figures.mjs";
import { stone } from "../fire_and_stones.mjs";
import { tufts } from "../fur.mjs";
import {
  stroke,
  fill,
  spray,
  oval,
  hand,
  dots,
  pigment,
  shaded,
  COAL,
  CREAM,
  BLOOD,
  strokes,
  fineLines,
} from "../paint.mjs";
import { shape, limb, limbs, placed, around } from "../shapes.mjs";

const pebblePlan = () => {
  const PREY = [
    [172, 214],
    [180, 168],
    [218, 148],
    [258, 112],
    [304, 98],
    [346, 112],
    [376, 144],
    [414, 160],
    [440, 192],
    [430, 226],
    [396, 230],
    [366, 238],
    [362, 308],
    [328, 308],
    [320, 254],
    [280, 262],
    [238, 254],
    [234, 308],
    [200, 308],
    [192, 250],
  ];
  const pebbles = PREY.flatMap(([x, y], k) => {
    const [nextX, nextY] = PREY[(k + 1) % PREY.length];
    const count = Math.max(1, Math.round(Math.hypot(nextX - x, nextY - y) / 20));
    return Array.from({ length: count }, (unused, step) => [
      x + ((nextX - x) * step) / count,
      y + ((nextY - y) * step) / count,
    ]);
  });
  const pebble = ([x, y], k) =>
    stone(x, y, 10.5 + (k % 3), 9.5 + (k % 2), k % 4 === 0 ? "#d8b880" : "#efe3c8", "#fffaf0");
  const spear = (from, to) => {
    const angle = Math.atan2(to[1] - from[1], to[0] - from[0]);
    const wing = (turn) =>
      `M${to[0]} ${to[1]}L${to[0] - 30 * Math.cos(angle + turn)} ${to[1] - 30 * Math.sin(angle + turn)}`;
    return stroke(
      `M${from[0]} ${from[1]}L${to[0]} ${to[1]}${wing(0.55)}${wing(-0.55)}`,
      11,
      "#3a1a10",
    );
  };
  const pointer = (joints, tip, colour) =>
    limbs(
      [
        joints,
        tip,
        [
          [joints[2][0], joints[2][1], 26],
          [(joints[2][0] + tip[2][0]) / 2 + 12, (joints[2][1] + tip[2][1]) / 2 + 16, 18],
        ],
      ],
      colour,
    );
  return (
    spray(306, 200, 300, 190, "#e8b478", 0.75) +
    hand(540, 170, 0.56, 12, "#8c2a17") +
    pigment(
      fill(
        shape([
          [122, 200],
          [190, 74],
          [320, 52],
          [456, 86],
          [500, 210],
          [440, 340],
          [290, 356],
          [150, 330],
        ]),
        "#4a1e12",
      ) +
        pebbles.map(pebble).join("") +
        stroke("M412 150C414 122 436 118 444 98M388 140C384 116 400 104 404 84", 9, "#e0b468") +
        stroke("M172 206C150 212 146 236 142 256", 8, "#e0b468") +
        oval(402, 190, 7, 7, CREAM) +
        spear([40, 96], [142, 150]) +
        spear([24, 272], [122, 232]) +
        spear([214, 404], [250, 330]) +
        spear([566, 86], [474, 142]) +
        pointer(
          [
            [-30, 420, 110],
            [50, 366, 78],
            [112, 328, 66],
          ],
          [
            [116, 318, 26],
            [152, 296, 23],
            [182, 270, 16],
          ],
          COAL,
        ) +
        pointer(
          [
            [640, 400, 110],
            [560, 346, 78],
            [498, 306, 64],
          ],
          [
            [490, 296, 26],
            [446, 270, 23],
            [412, 240, 16],
          ],
          "#e0b468",
        ),
    ) +
    fineLines(
      stroke("M32 352 66 398M50 340 84 384M566 324 540 366M584 336 558 378", 6, CREAM) +
        stroke("M172 280 180 268M426 246 416 234", 6, "#f0d8b0") +
        stroke("M262 172 276 212M292 160 306 204M322 162 334 202", 7, "#e0603a") +
        villager(36, 176, 0.9, "#4a2010", "#e0b468") +
        villager(566, 262, 0.9, "#4a2010", "#e0b468", -1),
    )
  );
};

const snareThinker = () => {
  const thinker = person({
    size: 1.42,
    look: -1,
    skin: "#8c2f18",
    light: "#d8784a",
    pelt: COAL,
    hip: [492, 300],
    chest: [470, 188],
    head: [424, 122],
    turn: -10,
    arms: [
      [
        [420, 270],
        [366, 292],
      ],
      [
        [416, 262],
        [412, 168],
      ],
    ],
    legs: [
      [
        [392, 262],
        [388, 366],
        [350, 380],
      ],
      [
        [410, 286],
        [420, 370],
        [382, 384],
      ],
    ],
    skirt: 0.5,
  });
  const sapling = limb(
    [
      [52, 396, 24],
      [58, 250, 20],
      [96, 120, 15],
      [170, 96, 9],
    ],
    COAL,
  );
  return (
    spray(440, 230, 230, 200, "#c9a06a", 0.7) +
    spray(170, 250, 170, 170, "#b8602e", 0.4) +
    `<g opacity=".75">${fineLines(bison(256, 46, 0.55, "#9a5a3a", "#2a1a12") + stagAt(544, 52, 0.2, "#9a5a3a", -1))}</g>` +
    hand(44, 90, 0.56, -10, "#93301b") +
    pigment(
      stroke("M12 398C160 390 420 402 590 394", 7, "#6a4a34") +
        stone(506, 356, 74, 40, "#6a5a4c", "#b8a890") +
        sapling +
        stroke(
          "M170 96C174 150 172 176 176 206M176 206C116 216 104 330 176 336 250 332 240 216 176 206Z",
          12,
          "#a4401e",
        ) +
        limb(
          [
            [130, 392, 13],
            [134, 332, 13],
          ],
          "#5a2412",
        ) +
        limb(
          [
            [222, 392, 13],
            [218, 332, 13],
          ],
          "#5a2412",
        ) +
        thinker.paint,
    ) +
    fineLines(
      thinker.lines +
        dots(
          around(9, 0, 0, 0, 0).map((unused, k) => [394 - k * 19, 124 + k * 11 + Math.sin(k) * 2]),
          5.5,
          BLOOD,
        ) +
        placed(
          178,
          372,
          0.9,
          0,
          oval(0, 4, 26, 16, "#8a5a3a") +
            oval(-26, -8, 13, 11, "#8a5a3a") +
            stroke("M-28-16-34-40M-22-16-22-42", 7, "#8a5a3a") +
            oval(26, 0, 6, 6, CREAM) +
            dots([[-30, -9]], 2.6, COAL),
        ) +
        stroke("M168 202 186 210M168 212 186 202", 5, COAL) +
        fill(
          "M66 220C92 196 118 204 122 210 108 232 84 234 66 220ZM60 280C36 256 14 262 10 268 22 290 44 294 60 280Z",
          COAL,
        ) +
        strokes(tufts(9, 50, 10, 392, 580, 12, 1, -14), 2.8, "#4a3024"),
    )
  );
};

const notchedBone = () => {
  const bone = limb(
    [
      [40, 330, 70],
      [150, 284, 56],
      [300, 220, 52],
      [450, 156, 58],
      [560, 104, 76],
    ],
    "#efe3c8",
  );
  const notch = (part, long) => {
    const x = 82 + part * 430;
    const y = 312 - part * 186;
    return [x - long * 0.2, y - long * 0.46, long * 0.4, long * 0.92];
  };
  const notches = Array.from({ length: 24 }, (unused, k) => notch(k / 23, k % 6 === 5 ? 50 : 30));
  const heap = (x, y, count) =>
    Array.from({ length: count }, (unused, k) => {
      const row = k < 3 ? 0 : k < 5 ? 1 : 2;
      const column = k - [0, 3, 5][row];
      return stone(x + column * 27 + row * 13, y - row * 20, 14, 11, "#c98a2e", "#f0d08a");
    }).join("");
  const cutter =
    limbs(
      [
        [
          [560, 440, 104],
          [520, 350, 80],
          [488, 292, 70],
        ],
        [
          [476, 280, 30],
          [440, 246, 27],
          [410, 236, 20],
        ],
        [
          [492, 270, 30],
          [462, 228, 27],
          [428, 218, 20],
        ],
        [
          [470, 304, 30],
          [430, 290, 27],
          [400, 262, 20],
        ],
      ],
      "#b8502a",
    ) + fill("M392 192 424 214 418 262 392 262Z", "#17100c");
  return (
    spray(300, 220, 330, 180, "#a4602c", 0.8) +
    `<g opacity=".65">${fineLines(stagAt(130, 70, 0.24, "#c9a67a") + stagAt(196, 78, 0.2, "#c9a67a") + stagAt(252, 72, 0.18, "#c9a67a") + bison(350, 56, 0.55, "#c07a44", "#2a1710"))}</g>` +
    hand(50, 160, 0.6, -10, "#c2562f") +
    pigment(
      ground(398, "#a87a4a") +
        shaded(
          bone +
            oval(34, 304, 36, 28, "#efe3c8") +
            oval(58, 358, 34, 26, "#efe3c8") +
            oval(546, 76, 36, 28, "#efe3c8") +
            oval(574, 130, 34, 28, "#efe3c8"),
          spray(330, 260, 300, 40, "#8a5a34", 0.7),
        ) +
        strokes(notches, 8, "#3a140a") +
        heap(116, 386, 3) +
        heap(212, 386, 5) +
        heap(312, 386, 6) +
        cutter,
    ) +
    fineLines(
      stroke("M412 230 404 244M432 212 424 226M406 254 396 262", 6, "#f0d8b0") +
        stroke("M500 338 552 312M510 358 562 332M520 378 572 352", 6, CREAM) +
        dots(
          around(4, 0, 0, 0, 0).map((unused, k) => [146 + k * 113, 252 - k * 49]),
          5.5,
          BLOOD,
        ) +
        strokes(tufts(9, 40, 10, 394, 420, 10, 1, -14), 2.6, "#d8a04c"),
    )
  );
};

export const TECHS = {
  Planning: { seed: 51, draw: pebblePlan },
  Reasoning: { seed: 52, draw: snareThinker },
  Counting: { seed: 53, draw: notchedBone },
};
