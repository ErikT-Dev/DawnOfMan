import { face, lined, painted } from "../figures.mjs";
import { fur } from "../fur.mjs";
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
  HIDE,
  OCHRE,
  RUST,
  SOOT,
  STRAW,
} from "../palette.mjs";
import { bandsOn, bulk, farHerd, grass, patch, softly } from "../patches.mjs";
import { limb, limbs, placed, within } from "../shapes.mjs";

const patchworkFields = () => {
  const plots = [
    {
      area: "M10 150C60 140 110 142 150 146L132 204C90 206 40 208 8 212Z",
      colour: OCHRE,
      rows: SOOT,
    },
    {
      area: "M168 146C220 138 270 140 300 142L302 200C250 204 200 204 150 204Z",
      colour: "#2a120c",
      rows: STRAW,
    },
    {
      area: "M318 142C370 140 410 142 440 148L464 204C410 200 360 204 320 200Z",
      colour: CREAM,
      rows: BLOOD,
    },
    {
      area: "M458 150C510 146 560 150 592 158L592 212C550 206 510 208 482 206Z",
      colour: OCHRE,
      rows: SOOT,
    },
    { area: "M8 226C60 220 110 220 160 222L132 282 8 286Z", colour: BRIGHT, rows: HIDE },
    { area: "M178 220C250 214 330 218 400 218L408 280 152 282Z", colour: STRAW, rows: HIDE },
    { area: "M418 218C480 216 540 220 592 226L592 288 426 282Z", colour: BRIGHT, rows: HIDE },
  ];
  const furrows = (area, rows, k) =>
    within(
      fill(area, COAL),
      stroke(
        Array.from(
          { length: 26 },
          (unused, at) =>
            `M${at * 26 - 40 + (k % 2) * 9} ${k % 2 === 0 ? 136 : 296}l${k % 2 === 0 ? 34 : 14} ${k % 2 === 0 ? 156 : -170}`,
        ).join(""),
        3.6,
        rows,
      ),
    );
  const bent = [
    [
      [-12, -88, 40],
      [28, -118, 40],
      [66, -106, 38],
    ],
    [
      [-12, -86, 34],
      [-24, -44, 24],
      [-20, 0, 16],
      [4, 4, 10],
    ],
    [
      [68, -106, 20],
      [86, -98, 20],
    ],
  ];
  const farLimbs = [
    [
      [-8, -86, 32],
      [16, -46, 22],
      [14, 0, 15],
      [38, 4, 10],
    ],
    [
      [62, -98, 20],
      [66, -58, 15],
      [92, -34, 11],
    ],
  ];
  const nearArm = [
    [
      [70, -98, 21],
      [92, -64, 16],
      [106, -26, 12],
    ],
  ];
  const worker = (x, y, size, pelt) => {
    const head = face({
      at: [100, -92],
      size: 0.62,
      turn: 24,
      skin: "#24120b",
      light: "#8a4526",
      hair: "bun",
    });
    const cloth = limb(
      [
        [-16, -76, 46],
        [6, -102, 48],
      ],
      pelt,
    );
    return {
      paint: placed(
        x,
        y,
        size,
        0,
        stroke("M58-84 128 2", 7, "#6a2e16") +
          fill("M118-8 136 4 126 22 106 12Z", CREAM) +
          limbs(farLimbs, "#4a2010") +
          softly(bent, "#f0cf8a", 10) +
          bulk(bent, "#1c100b", { light: "#6a3018", shade: COAL }) +
          cloth +
          head.paint +
          limbs(nearArm, "#1c100b"),
      ),
      lines: placed(
        x,
        y,
        size,
        0,
        head.lines +
          within(cloth, fur(6, 26, -46, -130, 80, 80, -3, 11, 2.4, [SOOT, HIDE])) +
          bandsOn(
            [
              [34, -117, 1.4, 14],
              [44, -115, 1.5, 14],
              [54, -111, 1.6, 14],
              [-23, -28, 0.1, 8],
              [-22, -18, 0.1, 8],
              [96, -52, 0.5, 6],
            ],
            4,
          ),
      ),
    };
  };
  const row = [
    worker(70, 380, 1.12, CREAM),
    worker(256, 384, 1.12, RUST),
    worker(442, 380, 1.12, CREAM),
  ];
  return (
    spray(300, 90, 260, 110, "#e09a50", 0.8) +
    farHerd(
      [
        ["bison", 66, 100, 0.55],
        ["stag", 548, 92, 0.24, -1],
        ["stag", 500, 100, 0.18, -1],
      ],
      "#d89a5a",
      0.6,
    ) +
    hand(70, 40, 0.48, -8, OCHRE) +
    pigment(
      patch(
        "M232 130C232 84 262 56 300 56S368 84 368 130Z",
        CHALK,
        spray(300, 132, 80, 44, OCHRE, 0.9),
      ) +
        stroke(
          "M222 98 196 84M240 62 222 38M276 42 268 16M322 42 330 14M358 62 378 38M378 98 404 84",
          7,
          STRAW,
        ) +
        plots
          .map(({ area, colour }) => patch(area, colour, spray(300, 130, 330, 60, CREAM, 0.3)))
          .join("") +
        patch(
          "M8 304C120 292 420 296 594 302L594 398 8 400Z",
          OCHRE,
          spray(300, 300, 330, 40, STRAW, 0.9) + spray(300, 410, 330, 50, HIDE, 0.8),
        ),
    ) +
    fineLines(
      plots.map(({ area, rows }, k) => furrows(area, rows, k)).join("") +
        grass(12, 330, HIDE) +
        grass(17, 352, SOOT) +
        grass(23, 396, SOOT),
    ) +
    pigment(painted(row)) +
    fineLines(
      lined(row) +
        dots(
          Array.from({ length: 13 }, (unused, k) => [210 + k * 30, 388 + (k % 2) * 8]),
          3.4,
          CREAM,
        ),
    )
  );
};

const wheatEar = (x, y, size, turn, rows, [dark, light], beard) => {
  const grain = (side, k) => {
    const [gx, gy] = [side * 13, -k * 23];
    return shaded(
      oval(
        gx,
        gy,
        11,
        18,
        k % 2 === 0 ? dark : light,
        `transform="rotate(${side * 28} ${gx} ${gy})"`,
      ),
      spray(gx + 3, gy - 9, 15, 12, CHALK, 0.55) + spray(gx - side * 8, gy + 13, 14, 12, HIDE, 0.8),
    );
  };
  const levels = Array.from({ length: rows }, (unused, k) => k);
  return placed(
    x,
    y,
    size,
    turn,
    strokes(
      levels.flatMap((k) => [-1, 1].map((side) => [side * 20, -k * 23 - 10, side * 26, -52])),
      3.4,
      beard,
    ) +
      levels.map((k) => grain(-1, k) + grain(1, k)).join("") +
      oval(0, -rows * 23, 10, 19, light),
  );
};

const seaOfWheat = () => {
  const row = (places, size, rows, colours, stem) =>
    places
      .map(([x, y, turn]) => {
        const angle = (turn * Math.PI) / 180;
        return (
          limb(
            [
              [x - 70, 430, 9 * size],
              [x - 34, y + 60, 8 * size],
              [x - 14 * Math.sin(angle), y + 14 * Math.cos(angle), 7 * size],
            ],
            stem,
          ) + wheatEar(x, y, size, turn, rows, colours, stem)
        );
      })
      .join("");
  return (
    spray(300, 300, 380, 200, "#c2662f", 0.7) +
    farHerd(
      [
        ["stag", 340, 40, 0.24],
        ["stag", 392, 50, 0.18],
      ],
      CLAY,
      0.6,
    ) +
    pigment(
      patch("M92 18C44 30 38 96 92 112 66 84 66 46 92 18Z", CHALK) +
        row(
          [
            [40, 210, 50],
            [150, 190, 52],
            [262, 204, 48],
            [372, 186, 52],
            [484, 200, 50],
          ],
          0.86,
          5,
          [HIDE, CLAY],
          CLAY,
        ) +
        spray(300, 350, 420, 100, SOOT, 0.95) +
        row(
          [
            [-10, 336, 52],
            [172, 322, 54],
            [354, 312, 54],
          ],
          1.66,
          5,
          [OCHRE, CREAM],
          BRIGHT,
        ) +
        shaded(
          oval(520, 384, 62, 40, SOOT) + oval(466, 352, 24, 21, SOOT),
          spray(520, 356, 60, 24, HIDE, 1),
        ) +
        fill("M446 350 426 358 446 364Z", OCHRE),
    ) +
    fineLines(
      oval(462, 348, 6, 5, CREAM) +
        dots([[461, 348]], 3, COAL) +
        stroke("M476 336Q492 346 488 366", 5, CREAM) +
        strokes(
          [
            [506, 362, 20, 6],
            [534, 362, 20, 8],
            [516, 382, 20, 6],
            [546, 384, 18, 8],
          ],
          5,
          BONE,
        ) +
        dots(
          [
            [190, 60],
            [240, 30],
            [470, 30],
            [540, 70],
            [150, 40],
          ],
          3,
          CREAM,
        ),
    )
  );
};

const thinToFat = () => {
  const pouch = (x, size, seeds) =>
    placed(
      x,
      350,
      size,
      0,
      patch(
        "M-14-40C-10-30-12-24-20-16-52 6-46 46 0 46S52 6 20-16C12-24 10-30 16-40Z",
        HIDE,
        spray(-14, 4, 30, 30, CLAY, 0.9),
      ) +
        limb(
          [
            [-15, -25, 9],
            [15, -25, 9],
          ],
          BLOOD,
        ) +
        dots(seeds, 7, STRAW),
    );
  const stem = (x, y, width) =>
    limb(
      [
        [x, 400, width],
        [x + 3, y + 40, width],
        [x, y, width],
      ],
      SOOT,
    );
  return (
    spray(430, 180, 260, 220, "#e0a878", 0.7) +
    hand(48, 56, 0.6, -10, BLOOD) +
    farHerd([
      ["stag", 150, 60, 0.3],
      ["bison", 232, 82, 0.4],
    ]) +
    pigment(
      patch(
        "M-10 372C140 358 440 366 610 374V420H-10Z",
        SOOT,
        spray(300, 376, 300, 16, HIDE, 0.9),
      ) +
        stem(92, 262, 6) +
        stem(250, 262, 10) +
        stem(456, 286, 18) +
        wheatEar(92, 256, 0.56, 0, 3, [BRIGHT, OCHRE], SOOT) +
        wheatEar(250, 250, 0.94, 0, 5, [OCHRE, STRAW], SOOT) +
        wheatEar(456, 280, 1.72, 0, 6, [STRAW, CREAM], SOOT) +
        pouch(160, 0.62, [[0, 18]]) +
        pouch(330, 0.9, [
          [-12, 16],
          [12, 20],
          [0, 32],
        ]) +
        pouch(552, 1.05, [
          [-18, 8],
          [4, 4],
          [22, 14],
          [-8, 26],
          [14, 32],
        ]),
    ) +
    fineLines(
      dots(
        [
          [126, 214],
          [148, 202],
          [170, 194],
          [192, 188],
          [306, 150],
          [326, 138],
          [346, 130],
          [366, 124],
        ],
        5,
        CREAM,
      ) + grass(5, 372, COAL),
    )
  );
};

export const TECHS = {
  Farming: { seed: 265, draw: patchworkFields },
  "Domestic Wheat": { seed: 266, draw: seaOfWheat },
  "Plant Breeding": { seed: 267, draw: thinToFat },
};
