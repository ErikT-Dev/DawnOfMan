import { ground, stagAt, bison, villager } from "../background.mjs";
import { person, painted, lined } from "../figures.mjs";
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
import { limb, limbs, placed, around } from "../shapes.mjs";

const splitPod = () => {
  const PEAS = Array.from({ length: 6 }, (unused, k) => {
    const part = (k + 0.5) / 6;
    return [
      118 + part * 370,
      322 - part * 236 + Math.sin(part * Math.PI) * 14,
      27 + Math.sin(part * Math.PI) * 9,
    ];
  });
  const back = fill(
    "M46 378C70 250 220 120 400 62 470 40 530 34 566 26 540 110 440 220 300 300 200 354 110 386 46 378Z",
    "#d89a34",
  );
  const front = fill(
    "M46 378C110 396 220 372 330 304 450 226 540 120 566 26 556 170 470 280 350 342 230 400 110 408 46 378Z",
    "#a8662a",
  );
  const tendril =
    "M566 26C590 6 600 30 584 40 566 48 558 24 580 8M120 236C80 210 40 220 34 180 30 146 72 138 78 166 82 188 50 190 54 170M430 330C470 350 520 330 540 356 554 382 520 396 510 376 504 358 528 356 526 370";
  const leafAt = (x, y, size, turn) =>
    placed(
      x,
      y,
      size,
      turn,
      fill("M0 0C-34-14-44-62 0-96 44-62 34-14 0 0Z", "#c98a2e") +
        stroke("M0 0V-84M0-24-18-40M0-24 18-40M0-48-15-62M0-48 15-62", 4, "#4a2010"),
    );
  return (
    spray(300, 210, 320, 200, "#a4602c", 0.7) +
    `<g opacity=".65">${fineLines(bison(80, 60, 0.62, "#c07a44", "#2a1710") + stagAt(180, 62, 0.2, "#c9a67a") + villager(548, 210, 0.9, "#a4683a", "#6a4630", -1))}</g>` +
    hand(560, 290, 0.6, 12, "#c2562f") +
    pigment(
      stroke(tendril, 7, "#c98a2e") +
        leafAt(120, 236, 0.8, -28) +
        leafAt(140, 222, 0.76, 30) +
        leafAt(430, 334, 0.7, 118) +
        shaded(
          back,
          spray(300, 140, 260, 80, "#f0c870", 0.8) + spray(300, 250, 240, 60, "#5a2f12", 0.95),
        ) +
        PEAS.map(([x, y, r]) =>
          shaded(
            oval(x, y, r, r, "#efe3c8"),
            spray(x + r * 0.5, y + r * 0.7, r * 1.1, r, "#8a6a34", 0.9),
          ),
        ).join("") +
        shaded(
          front,
          spray(200, 390, 220, 40, "#5a2f12", 0.8) + spray(470, 230, 120, 70, "#e0a848", 0.7),
        ),
    ) +
    fineLines(
      stroke("M46 378C70 250 220 120 400 62 470 40 530 34 566 26", 5, "#f0d08a") +
        PEAS.map(([x, y, r]) =>
          oval(x - r * 0.35, y - r * 0.4, r * 0.24, r * 0.18, "#fffaf0"),
        ).join("") +
        strokes(tufts(6, 20, 150, 330, 260, 30, 12, -7), 2.6, "#e0b468") +
        stroke("M46 378C34 388 26 392 16 392", 8, "#c98a2e") +
        dots(
          [
            [250, 396],
            [274, 392],
            [262, 382],
            [300, 396],
          ],
          6,
          CREAM,
        ),
    )
  );
};

const familyOnTheMove = () => {
  const walker = ({ x, size, stride, ...looks }) =>
    person({
      size: size * 0.92,
      hip: [x, 250 + (1 - size) * 130],
      chest: [x + 10 * size, 250 + (1 - size) * 130 - 82 * size],
      head: [x + 26 * size, 250 + (1 - size) * 130 - 136 * size],
      legs: [
        [
          [x - 6 * size, 386 - 72 * size],
          [x - stride * size, 386 - 22 * size],
          [x - (stride - 14) * size, 386 - 6 * size],
        ],
        [
          [x + 34 * size, 386 - 76 * size],
          [x + 38 * size, 386 - 14 * size],
          [x + 62 * size, 386 - 6 * size],
        ],
      ],
      ...looks,
    });
  const father = walker({
    x: 466,
    size: 1,
    stride: 44,
    skin: COAL,
    light: "#7a3a20",
    pelt: "#c8602e",
    arms: [
      [
        [450, 226],
        [486, 246],
      ],
      [
        [512, 206],
        [548, 182],
      ],
    ],
  });
  const mother = walker({
    x: 296,
    size: 0.95,
    stride: 42,
    skin: "#8c2f18",
    light: "#dc8a50",
    pelt: "#efe3c8",
    seed: 9,
    arms: [
      [
        [330, 220],
        [360, 184],
      ],
      [
        [320, 230],
        [364, 238],
      ],
    ],
  });
  const child = walker({
    x: 176,
    size: 0.62,
    stride: 40,
    skin: COAL,
    light: "#7a3a20",
    pelt: "#c8602e",
    hair: "short",
    seed: 14,
    arms: [
      [
        [170, 270],
        [186, 284],
      ],
      [
        [206, 262],
        [228, 246],
      ],
    ],
  });
  const people = [child, mother, father];
  const pack = (x, y, size, colour) =>
    shaded(
      fill(
        `M${x - 48 * size} ${y + 44 * size}C${x - 70 * size} ${y - 10 * size} ${x - 40 * size} ${y - 62 * size} ${x} ${y - 58 * size} ${x + 36 * size} ${y - 50 * size} ${x + 40 * size} ${y + 30 * size} ${x + 22 * size} ${y + 52 * size}Z`,
        colour,
      ),
      spray(x - 30 * size, y + 30 * size, 50 * size, 50 * size, "#3a140a", 0.7),
    ) +
    stroke(
      `M${x - 52 * size} ${y - 12 * size}L${x + 32 * size} ${y - 20 * size}M${x - 54 * size} ${y + 20 * size}L${x + 32 * size} ${y + 16 * size}`,
      7 * size,
      "#2e160e",
    );
  const dog =
    limbs(
      [
        [
          [44, 338, 25],
          [76, 338, 26],
          [94, 326, 18],
        ],
        [
          [94, 322, 21],
          [114, 324, 9],
        ],
        [
          [44, 342, 10],
          [34, 384, 7],
        ],
        [
          [54, 344, 10],
          [58, 384, 7],
        ],
        [
          [84, 344, 10],
          [76, 384, 7],
        ],
        [
          [90, 344, 10],
          [100, 384, 7],
        ],
        [
          [36, 334, 8],
          [22, 316, 5],
        ],
      ],
      "#5a2412",
    ) + fill("M86 314 86 298 98 312Z", "#5a2412");
  return (
    spray(360, 210, 330, 180, "#f0cc80", 0.75) +
    `<g opacity=".75">${fineLines(
      fill("M22 236 52 178 82 236Z", "#7a3a20") +
        fill("M84 238 106 194 128 238Z", "#7a3a20") +
        stroke(
          "M52 170C40 148 66 134 54 110 44 90 66 74 58 50M108 186C98 166 118 152 110 132",
          5,
          "#7a3a20",
        ) +
        stagAt(170, 60, 0.2, "#7a3a20") +
        stagAt(224, 68, 0.17, "#7a3a20"),
    )}</g>` +
    pigment(
      ground(394, "#6a3018") +
        dog +
        limb(
          [
            [340, 52, 9],
            [470, 98, 12],
            [596, 142, 9],
          ],
          "#5a2412",
        ) +
        limb(
          [
            [350, 30, 8],
            [470, 86, 11],
            [596, 118, 8],
          ],
          "#8c4a22",
        ) +
        pack(428, 176, 1.08, "#d87a34") +
        pack(258, 184, 1.02, "#5a2412") +
        pack(150, 286, 0.5, "#a4502a") +
        painted(people) +
        limb(
          [
            [548, 60, 10],
            [550, 200, 12],
            [560, 388, 9],
          ],
          "#5a2412",
        ) +
        limb(
          [
            [366, 130, 9],
            [366, 260, 11],
            [372, 388, 8],
          ],
          "#4a2010",
        ),
    ) +
    fineLines(
      lined(people) +
        strokes(tufts(4, 14, 380, 130, 60, 80, -6, 12), 3, "#5a2412") +
        strokes(tufts(14, 14, 212, 140, 56, 80, -6, 12), 3, "#d8a04c") +
        stroke(
          "M396 24Q404 14 412 24 420 14 428 24M300 40Q308 30 316 40 324 30 332 40",
          3.6,
          COAL,
        ) +
        dots(
          around(8, 0, 0, 0, 0).map((unused, k) => [18 + k * 16, 398 + (k % 2) * 5]),
          3.4,
          "#4a2010",
        ) +
        strokes(tufts(9, 50, 10, 392, 580, 12, 2, -14), 2.8, "#4a2010"),
    )
  );
};

const foodWheel = () => {
  const spot = (k) => [
    300 + 196 * Math.cos((k * Math.PI) / 3 - Math.PI / 2),
    206 + 134 * Math.sin((k * Math.PI) / 3 - Math.PI / 2),
  ];
  const [top, upperRight, lowerRight, bottom, lowerLeft, upperLeft] = Array.from(
    { length: 6 },
    (unused, k) => spot(k),
  );
  const fish = placed(
    top[0],
    top[1],
    1,
    0,
    shaded(
      fill("M-66 0C-40-36 14-34 40-6L70-28 62 0 70 28 40 6C14 34-40 36-66 0Z", "#efe3c8"),
      spray(0, 24, 60, 16, "#a4683a", 0.9),
    ) +
      oval(-44, -6, 5, 5, COAL) +
      stroke("M-28-18Q-18 0-28 18M-8-16Q2 0-8 16M12-12Q20 0 12 12", 5, BLOOD),
  );
  const root = placed(
    upperRight[0],
    upperRight[1],
    0.92,
    40,
    fill(
      "M-20-50C20-60 36-20 26 20 18 50 4 70 0 90-6 66-30 40-34 6-36-20-34-40-20-50Z",
      "#d8843a",
    ) +
      stroke("M-28-20-8-16M-2 6 24 8M-26 24-6 28M-8 50 8 52", 5, "#4a1c10") +
      stroke("M-10-52-22-82M0-54 2-86M10-52 28-78", 8, COAL),
  );
  const egg = placed(
    lowerRight[0],
    lowerRight[1],
    1,
    14,
    shaded(oval(0, 0, 42, 54, "#f3e8d0"), spray(24, 36, 36, 36, "#a4683a", 0.8)) +
      dots(
        [
          [-16, -22],
          [10, -30],
          [20, -6],
          [-8, 4],
          [-22, 20],
          [12, 24],
          [0, -12],
          [-4, 36],
        ],
        5.5,
        "#7a3a20",
      ),
  );
  const fruit = placed(
    bottom[0],
    bottom[1],
    1,
    0,
    shaded(oval(-22, 6, 34, 34, "#17100c"), spray(-34, -8, 16, 14, "#8a4a5a", 0.9)) +
      shaded(oval(28, 10, 32, 32, "#17100c"), spray(18, -4, 16, 14, "#8a4a5a", 0.9)) +
      stroke("M-20-26Q-6-46 6-48 18-44 26-20", 7, "#d8a04c") +
      fill("M6-48C24-70 50-62 58-44 40-36 20-36 6-48Z", "#e0a848"),
  );
  const snail = placed(
    lowerLeft[0],
    lowerLeft[1],
    1,
    0,
    limb(
      [
        [50, 38, 10],
        [0, 38, 22],
        [-44, 30, 19],
        [-56, 6, 15],
      ],
      "#efe3c8",
    ) +
      stroke("M-60 0-70-22M-52-2-52-24", 5, "#efe3c8") +
      oval(6, 0, 42, 38, "#d8a04c") +
      stroke("M8 2C2-8 18-14 24-2 28 16 0 24-10 6-18-18 12-34 32-18", 7, "#4a1c10"),
  );
  const meat = placed(
    upperLeft[0],
    upperLeft[1],
    1,
    -30,
    limb(
      [
        [0, 20, 20],
        [0, 74, 15],
      ],
      "#efe3c8",
    ) +
      oval(-9, 80, 11, 10, "#efe3c8") +
      oval(9, 80, 11, 10, "#efe3c8") +
      shaded(
        fill("M0-58C38-56 50-16 36 16 24 40-24 40-36 16-50-16-38-56 0-58Z", "#c2482a"),
        spray(-14, -26, 26, 30, "#f0a070", 0.9),
      ) +
      stroke("M-18-10Q0 4 20-8M-14 14Q0 24 16 14", 5, "#5a1408"),
  );
  return (
    spray(300, 204, 330, 220, "#c9742e", 0.55) +
    hand(34, 210, 0.56, -10, "#e0a848") +
    hand(566, 210, 0.56, 10, "#e0a848") +
    pigment(
      oval(300, 206, 82, 58, "#e0a848") +
        oval(300, 206, 68, 46, COAL) +
        stroke(
          Array.from({ length: 6 }, (unused, k) => {
            const angle = (k * Math.PI) / 3 - Math.PI / 3;
            return `M${300 + 92 * Math.cos(angle)} ${206 + 66 * Math.sin(angle)}L${300 + 268 * Math.cos(angle)} ${206 + 184 * Math.sin(angle)}`;
          }).join(""),
          9,
          "#17100c",
        ) +
        fish +
        root +
        egg +
        fruit +
        snail +
        meat,
    ) +
    fineLines(
      placed(
        300,
        220,
        0.86,
        0,
        `<circle cx="0" cy="-34" r="9" fill="${CREAM}"/>` +
          stroke("M0-22V4M0-16-24-34M0-16 24-34M0 4-14 26M0 4 14 26", 8, CREAM),
      ) + dots(around(26, 300, 206, 75, 52), 3, "#4a1c10"),
    )
  );
};

export const TECHS = {
  "Eating Legumes": { seed: 36, draw: splitPod },
  "Nomadic Life": { seed: 37, draw: familyOnTheMove },
  "Wide Diet": { seed: 38, draw: foodWheel },
};
