import { ground, stagAt, bison } from "../background.mjs";
import { person, painted, lined } from "../figures.mjs";
import { flame } from "../fire_and_stones.mjs";
import { tufts } from "../fur.mjs";
import {
  stroke,
  fill,
  spray,
  oval,
  chance,
  hand,
  dots,
  pigment,
  shaded,
  COAL,
  CREAM,
  strokes,
  fineLines,
} from "../paint.mjs";
import { line, shape, limbs, within, placed, around } from "../shapes.mjs";

const caveMouth = () => {
  const outer = shape([
    [300, 14],
    [430, 44],
    [520, 130],
    [548, 260],
    [530, 420],
    [70, 420],
    [52, 260],
    [84, 126],
    [170, 42],
  ]);
  const inner = shape([
    [306, 58],
    [396, 88],
    [456, 160],
    [474, 270],
    [462, 420],
    [140, 420],
    [126, 270],
    [146, 164],
    [208, 86],
  ]);
  const teeth = [
    [196, 96, 14, 50],
    [232, 76, 13, 40],
    [270, 62, 16, 62],
    [312, 58, 13, 38],
    [350, 68, 16, 56],
    [390, 84, 13, 44],
    [424, 112, 13, 48],
  ]
    .map(([x, y, half, long]) =>
      fill(`M${x - half} ${y - 14}L${x + half} ${y - 14} ${x} ${y + long}Z`, "#c08a4e"),
    )
    .join("");
  const glint = (x) =>
    shaded(
      fill(
        shape([
          [x - 32, 226],
          [x, 210],
          [x + 32, 226],
          [x, 242],
        ]),
        "#f0b43c",
      ),
      spray(x, 226, 20, 14, "#fff2c0", 0.9),
    ) + oval(x, 226, 5.5, 14, COAL);
  return (
    spray(300, 230, 340, 260, "#d8944a", 0.95) +
    hand(34, 110, 0.6, -10, "#c2562f") +
    hand(564, 100, 0.6, 10, "#c2562f") +
    pigment(
      shaded(
        fill(outer, "#9a5e34"),
        spray(200, 60, 200, 90, "#e0a868", 0.8) + spray(500, 340, 110, 140, "#3a1c12", 0.8),
      ) +
        fill(inner, "#0a0604") +
        within(fill(inner, COAL), spray(300, 230, 130, 50, "#7a3a14", 0.7)) +
        teeth +
        glint(250) +
        glint(350) +
        fill("M-10 384C80 374 180 392 300 388S520 378 610 386L610 420-10 420Z", "#4a2a1a"),
    ) +
    flame(118, 314, 0.4, "#c2482a", "#f0b43c", "#fff2c0") +
    spray(118, 292, 60, 54, "#f0b43c", 0.8) +
    fineLines(
      person({
        size: 0.42,
        skin: "#c8643a",
        pelt: "#efe3c8",
        hip: [82, 344],
        chest: [84, 312],
        head: [90, 288],
        arms: [
          [
            [72, 328],
            [66, 344],
          ],
          [
            [100, 322],
            [116, 318],
          ],
        ],
        legs: [
          [
            [78, 364],
            [70, 386],
            [80, 388],
          ],
          [
            [92, 364],
            [94, 386],
            [104, 388],
          ],
        ],
      }).paint +
        stroke("M116 336 118 312", 4, "#4a2414") +
        stroke(
          "M172 70 196 60M96 176 112 150M80 260 100 240M500 160 520 190M512 270 530 300M420 60 446 76M88 330 106 314",
          4,
          "#4a2414",
        ) +
        dots(around(22, 300, 262, 222, 214, Math.PI * 1.06, Math.PI * 1.94), 4, CREAM) +
        stroke("M520 60Q528 50 536 60 544 50 552 60M62 50Q70 40 78 50 86 40 94 50", 4, COAL) +
        fill("M430 392 444 380 458 392Z", CREAM) +
        stroke("M200 394 236 390M204 388 206 398M232 386 234 396", 5, CREAM),
    )
  );
};

const sacredTree = () => {
  const roll = chance(91);
  const tree = limbs(
    [
      [
        [300, 390, 130],
        [296, 290, 84],
        [300, 190, 72],
        [300, 100, 48],
      ],
      [
        [296, 230, 54],
        [220, 170, 38],
        [140, 140, 24],
        [84, 92, 12],
      ],
      [
        [304, 220, 54],
        [384, 166, 38],
        [462, 140, 24],
        [520, 94, 12],
      ],
      [
        [296, 150, 40],
        [244, 90, 26],
        [206, 26, 12],
      ],
      [
        [304, 150, 40],
        [356, 90, 26],
        [398, 26, 12],
      ],
      [
        [300, 110, 34],
        [302, 50, 20],
        [298, 6, 10],
      ],
      [
        [270, 376, 50],
        [214, 390, 28],
        [160, 402, 9],
      ],
      [
        [330, 376, 50],
        [386, 390, 28],
        [440, 402, 9],
      ],
    ],
    COAL,
  );
  const leaves = Array.from({ length: 150 }, () => {
    const angle = Math.PI * (1 + roll());
    const reach = Math.sqrt(0.16 + roll() * 0.84);
    return [300 + 262 * reach * Math.cos(angle), 178 + 172 * reach * Math.sin(angle), roll() * 180];
  });
  const foliage = leaves
    .map(([x, y, turn], k) =>
      placed(x, y, 1, turn, oval(0, 0, 19, 10, ["#8c2a17", "#b8502a", "#5a2010"][k % 3])),
    )
    .join("");
  const bower = (x, look, looks) =>
    person({
      size: 0.72,
      look,
      hip: [x, 356],
      chest: [x + look * 48, 332],
      head: [x + look * 84, 348],
      turn: look * 52,
      arms: [
        [
          [x + look * 84, 368],
          [x + look * 118, 384],
        ],
      ],
      legs: [
        [
          [x + look * 32, 382],
          [x - look * 18, 388],
          [x - look * 30, 392],
        ],
      ],
      ...looks,
    });
  const bowers = [
    bower(64, 1, { skin: "#a43c1e", pelt: "#efe3c8" }),
    bower(536, -1, { skin: "#a43c1e", pelt: "#17100c", hair: "bun" }),
  ];
  return (
    spray(300, 160, 320, 200, "#f0d28a", 0.8) +
    hand(40, 220, 0.6, -10, "#8c2a17") +
    hand(562, 220, 0.6, 10, "#8c2a17") +
    pigment(
      ground(398, "#6a3018") +
        foliage +
        tree +
        leaves
          .slice(0, 26)
          .map(([x, y, turn]) => placed(x, y, 0.9, turn, oval(0, 0, 18, 10, "#d8843a")))
          .join("") +
        painted(bowers),
    ) +
    fineLines(
      lined(bowers) +
        stroke(
          "M196 168C190 190 202 204 194 226M232 186C226 206 240 220 230 244M404 164C398 186 412 202 402 224M368 186C362 206 376 222 366 246M438 150C432 170 446 184 438 204",
          7,
          CREAM,
        ) +
        oval(300, 236, 25, 28, "#d8a04c") +
        oval(300, 238, 14, 17, COAL) +
        dots(around(12, 300, 236, 37, 42), 4.4, CREAM) +
        stroke("M268 300 276 356M296 296 296 366M326 300 322 356", 4, "#8a5426") +
        oval(150, 124, 13, 9, CREAM) +
        fill("M160 120 172 124 160 128Z", "#d87a34") +
        oval(456, 122, 13, 9, CREAM) +
        fill("M446 118 434 122 446 126Z", "#d87a34") +
        strokes(tufts(9, 40, 10, 394, 580, 12, 2, -14), 2.8, "#4a2010"),
    )
  );
};

const greatWaterfall = () => {
  const next = chance(37);
  const cliff =
    fill(
      "M-10 88C40 70 90 82 140 66 180 56 220 70 262 60L256 118 222 130 230 196 186 214 196 288 150 306 160 420-10 420Z",
      "#4a1e12",
    ) +
    fill(
      "M610 74C560 60 510 84 460 68 420 58 380 70 344 60L350 118 384 132 376 196 420 216 410 288 452 308 440 420 610 420Z",
      "#4a1e12",
    );
  const water = fill(
    "M250 44C280 36 326 36 356 44 356 90 360 124 392 142 396 180 398 204 424 226 424 268 428 296 462 330L468 392 134 392 140 330C176 296 180 268 180 226 208 204 210 180 214 142 246 124 250 90 250 44Z",
    CREAM,
  );
  const threads = Array.from({ length: 13 }, (unused, k) => {
    const side = (k - 6) / 6;
    const at = (reach) => 303 + side * reach + (next() - 0.5) * 6;
    return line([
      [at(42), 52 + next() * 20],
      [at(46), 112],
      [at(78), 158],
      [at(82), 204],
      [at(110), 246],
      [at(116), 292],
      [at(148), 336 + next() * 14],
    ]);
  }).join("");
  const mist = Array.from({ length: 16 }, () =>
    oval(
      150 + next() * 310,
      356 + next() * 34,
      20 + next() * 22,
      12 + next() * 9,
      next() > 0.5 ? "#f3e8d0" : "#d8c4a0",
    ),
  ).join("");
  const eagle = limbs(
    [
      [
        [500, 40, 18],
        [450, 14, 17],
        [412, 28, 6],
      ],
      [
        [500, 40, 18],
        [546, 10, 17],
        [586, 22, 6],
      ],
      [
        [484, 34, 14],
        [500, 42, 19],
        [518, 56, 13],
      ],
    ],
    COAL,
  );
  return (
    spray(300, 60, 330, 120, "#f0c070", 0.8) +
    hand(48, 30, 0.44, -10, "#8c2a17") +
    pigment(
      shaded(
        cliff,
        spray(120, 70, 160, 40, "#a4562c", 0.9) + spray(490, 70, 160, 40, "#a4562c", 0.9),
      ) +
        shaded(
          water,
          spray(212, 230, 30, 220, "#a48a68", 0.8) + spray(404, 230, 30, 220, "#a48a68", 0.8),
        ) +
        fill("M-10 382C120 372 480 372 610 382L610 420-10 420Z", "#c8a478") +
        mist +
        eagle,
    ) +
    fineLines(
      stroke(threads, 4.5, "#a4805a") +
        stroke(
          "M20 140 70 134 96 146M120 128 200 134M14 214 60 222 130 210M40 290 120 298M580 140 520 134 498 146M480 128 400 136M590 214 540 222 470 212M560 290 480 298M160 170 200 166M440 170 400 166M70 340 130 348M530 340 474 348",
          5,
          "#d88a4e",
        ) +
        placed(
          300,
          372,
          1.1,
          0,
          stroke("M-5 0-8 26M5 0 8 26", 8, COAL) +
            fill("M-10-34 10-34 12 4-12 4Z", COAL) +
            stroke("M-8-30-26-54M8-30 26-54", 7, COAL) +
            oval(0, -46, 9, 10, COAL) +
            fill("M-12-8 12-8 14 8-14 8Z", "#c2482a"),
        ) +
        stagAt(66, 104, 0.18, "#e8c078") +
        bison(520, 104, 0.4, "#e8c078", "#4a2414", -1) +
        stroke("M516 46 524 48", 5, "#d8a04c") +
        strokes(tufts(5, 24, 6, 392, 130, 12, 1, -18), 3, COAL) +
        strokes(tufts(15, 24, 470, 392, 126, 12, 1, -18), 3, COAL),
    )
  );
};

export const TECHS = {
  "The Unknown": { seed: 42, draw: caveMouth },
  "Nature Worship": { seed: 43, draw: sacredTree },
  "Awe of Nature": { seed: 44, draw: greatWaterfall },
};
