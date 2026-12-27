import { villager } from "../background.mjs";
import { scallop } from "../crafts.mjs";
import { face, lined, painted } from "../figures.mjs";
import { blaze } from "../fire_and_stones.mjs";
import { tufts } from "../fur.mjs";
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
import { bandsOn, bulk, hairs, patch, softly } from "../patches.mjs";
import { around, limb, limbs, placed } from "../shapes.mjs";

const warriorFace = () => {
  const jaw = (row) =>
    Array.from({ length: 8 }, (unused, k) => {
      const x = 212 + k * 19.5;
      return row === 0
        ? fill(`M${x - 8} 312 ${x + 9} 312 ${x + 6} 338 ${x - 5} 338Z`, CREAM)
        : fill(`M${x - 5} 348 ${x + 6} 348 ${x + 9} 370 ${x - 8} 370Z`, CREAM);
    }).join("");
  const near = [
    [
      [660, 330, 100],
      [580, 290, 74],
      [540, 268, 56],
    ],
    [
      [552, 252, 32],
      [500, 236, 28],
      [444, 240, 18],
    ],
    [
      [552, 280, 32],
      [504, 272, 28],
      [452, 276, 18],
    ],
  ];
  const far = [
    [
      [556, 306, 32],
      [520, 312, 28],
      [500, 330, 20],
    ],
    [
      [560, 244, 30],
      [540, 200, 24],
      [514, 180, 16],
    ],
  ];
  const face =
    "M136 184C132 92 190 46 280 46S428 92 424 184C424 270 394 340 350 396L330 420H230L210 396C166 340 136 270 136 184Z";
  return (
    spray(280, 200, 330, 230, "#c2662f", 0.55) +
    hand(48, 60, 0.56, -10, STRAW) +
    pigment(
      strokes(
        Array.from({ length: 15 }, (unused, k) => {
          const angle = -Math.PI * (0.04 + (0.92 * k) / 14);
          return [
            280 + Math.cos(angle) * 130,
            170 + Math.sin(angle) * 110,
            Math.cos(angle) * 74,
            Math.sin(angle) * 74,
          ];
        }),
        30,
        COAL,
      ) +
        patch(
          face,
          CLAY,
          spray(280, 80, 120, 46, STRAW, 0.8) +
            spray(150, 330, 60, 110, SOOT, 0.8) +
            spray(410, 330, 60, 110, SOOT, 0.8) +
            fill("M120 132C220 122 340 122 440 132V204C340 212 220 212 120 204Z", COAL) +
            fill("M120 214C220 220 340 220 440 214V250C340 258 220 258 120 250Z", CHALK) +
            fill("M120 260C220 268 340 268 440 260V290C340 298 220 298 120 290Z", BLOOD),
        ) +
        fill("M160 158C184 144 226 154 250 184 222 196 180 190 160 158Z", CREAM) +
        fill("M400 158C376 144 334 154 310 184 338 196 380 190 400 158Z", CREAM) +
        limb(
          [
            [280, 190, 18],
            [280, 230, 28],
            [280, 258, 46],
          ],
          "#8c4a26",
        ) +
        patch(
          "M186 314C230 296 330 296 374 314 386 340 372 372 344 380 300 370 260 370 216 380 188 372 174 340 186 314Z",
          COAL,
          "",
        ) +
        jaw(0) +
        jaw(1) +
        fill("M200 308 222 308 212 350ZM338 308 360 308 348 350Z", CHALK) +
        limbs(far, "#94562c") +
        bulk(near, CLAY, { light: STRAW, shade: HIDE }) +
        oval(436, 238, 15, 14, CHALK) +
        oval(444, 276, 15, 13, BLOOD),
    ) +
    fineLines(
      dots(
        [
          [216, 172],
          [344, 172],
        ],
        9,
        COAL,
      ) +
        dots(
          [
            [266, 258],
            [294, 258],
          ],
          5,
          COAL,
        ) +
        dots(
          Array.from({ length: 9 }, (unused, k) => [
            192 + k * 22,
            104 - Math.sin((k * Math.PI) / 8) * 26,
          ]),
          6,
          CHALK,
        ) +
        strokes(
          [
            [170, 318, 16, 34],
            [186, 340, 16, 34],
            [390, 318, -16, 34],
            [374, 340, -16, 34],
          ],
          6,
          BLOOD,
        ) +
        bandsOn(
          [
            [592, 294, 2.05, 32],
            [574, 284, 2.05, 30],
          ],
          6,
        ) +
        dots(
          [
            [40, 180],
            [54, 196],
            [40, 212],
            [54, 228],
            [40, 244],
            [54, 260],
          ],
          4.4,
          STRAW,
        ),
    )
  );
};

const herdOnTheWall = () => {
  const NEAR = [
    [
      [-112, -14, 66],
      [-40, -8, 82],
      [44, -24, 104],
      [92, -26, 76],
    ],
    [
      [90, -30, 62],
      [136, -8, 44],
      [170, 22, 30],
    ],
    [
      [-112, 0, 52],
      [-124, 56, 26],
      [-108, 116, 14],
    ],
    [
      [60, 6, 46],
      [76, 62, 23],
      [62, 120, 14],
    ],
    [
      [-138, -30, 13],
      [-168, 6, 9],
      [-170, 60, 15],
    ],
  ];
  const FAR = [
    [
      [-80, 10, 42],
      [-66, 64, 21],
      [-78, 112, 13],
    ],
    [
      [30, 10, 40],
      [22, 66, 20],
      [38, 112, 13],
    ],
  ];
  const HORNS = [
    [
      [112, -56, 16],
      [136, -92, 13],
      [120, -128, 6],
    ],
    [
      [128, -46, 16],
      [172, -74, 13],
      [174, -114, 6],
    ],
  ];
  const bull = (x, y, size, colour, light, farColour, horn, marks) => ({
    paint: placed(
      x,
      y,
      size,
      0,
      limbs(FAR, farColour) +
        softly(NEAR.slice(0, 2), "#d8c8ac", 14) +
        bulk(NEAR, colour, { light, shade: farColour }) +
        limbs(HORNS, horn) +
        oval(176, 28, 13, 12, horn),
    ),
    lines: placed(
      x,
      y,
      size,
      0,
      hairs(NEAR.slice(0, 2), 7, 40, [-13, 6], [farColour, light]) +
        marks +
        oval(136, -20, 6, 5, CREAM) +
        dots([[138, -20]], 3, COAL),
    ),
  });
  const bulls = [
    bull(398, 116, 0.86, OCHRE, STRAW, HIDE, SOOT, ""),
    bull(170, 146, 0.94, RED_OCHRE, RUST, SOOT, COAL, dots(around(7, -40, -10, 34, 20), 6, CREAM)),
    bull(
      360,
      254,
      1.14,
      COAL,
      EARTH,
      SOOT,
      COAL,
      strokes(
        [0, 1, 2, 3].map((k) => [-60 + k * 20, -34, -8, 44]),
        6,
        CREAM,
      ),
    ),
  ];
  const lamp = (x) =>
    fill(`M${x - 20} 374H${x + 20}L${x + 13} 392H${x - 13}Z`, SOOT) + blaze(x, 376, 0.3);
  return (
    spray(100, 350, 170, 110, "#d8a04c", 0.7) +
    spray(300, 180, 320, 170, "#e8d0a0", 0.5) +
    hand(48, 48, 0.56, -10, BLOOD) +
    hand(112, 40, 0.5, 6, BLOOD) +
    hand(560, 344, 0.5, 12, BLOOD) +
    pigment(painted(bulls) + lamp(54)) +
    fineLines(
      lined(bulls) +
        villager(
          112,
          356,
          1.2,
          SOOT,
          OCHRE,
          1,
          stroke("M-7-30-13-16-9-4M9-30 24-44 38-58", 5, SOOT),
        ) +
        dots(
          Array.from({ length: 9 }, (unused, k) => [230 + k * 15, 24 + (k % 2) * 9]),
          3.4,
          BLOOD,
        ),
    )
  );
};

const shellBowls = () => {
  const bowls = [
    [150, 112, 1.02, -8, RED_OCHRE, "#c2562f"],
    [446, 108, 1.02, 8, "#17100c", "#5a4a44"],
    [150, 304, 1.02, 6, CHALK, "#ffffff"],
    [448, 304, 1.02, -6, "#d8a04c", "#e8c27a"],
  ];
  const shells = bowls.map(([x, y, size, turn]) => scallop(x, y, size, turn, EARTH, "#efe3c8"));
  const brush = (x, y, turn, colour) =>
    placed(
      x,
      y,
      1,
      turn,
      limb(
        [
          [0, 74, 9],
          [0, -30, 11],
        ],
        "#4a2414",
      ) +
        fill("M-11-28H11L6-50 0-76-6-50Z", colour) +
        stroke("M-9-26H9", 6, CREAM),
    );
  const lump = (x, y, colour) =>
    fill(
      `M${x - 18} ${y + 8}L${x - 12} ${y - 12} ${x + 6} ${y - 16} ${x + 20} ${y - 2} ${x + 12} ${y + 14}Z`,
      colour,
    );
  return (
    spray(300, 204, 310, 200, "#f8e8b8", 0.7) +
    pigment(
      stroke("M268 366C290 350 310 380 342 362", 15, RED_OCHRE) +
        stroke("M264 28C290 16 310 44 340 28", 15, "#17100c") +
        shells.map(({ paint }) => paint).join("") +
        brush(276, 214, -28, RED_OCHRE) +
        brush(330, 210, 24, "#17100c") +
        lump(300, 100, RED_OCHRE) +
        lump(262, 124, OCHRE) +
        lump(330, 132, RED_OCHRE) +
        lump(302, 316, "#2a1a14") +
        lump(270, 330, OCHRE) +
        lump(336, 326, CHALK),
    ) +
    fineLines(
      shells.map(({ lines }) => lines).join("") +
        bowls
          .map(([x, y, size, turn, colour, light]) =>
            shaded(
              oval(x, y - 10, 62 * size, 45 * size, colour),
              spray(x - 20, y - 26, 34, 18, light, 0.9),
            ),
          )
          .join("") +
        dots(
          tufts(6, 26, 240, 70, 120, 280, 0, 0).map(([x, y]) => [x, y]),
          3.4,
          "#8c2a17",
        ) +
        dots(
          [
            [28, 210],
            [44, 200],
            [60, 212],
            [560, 206],
            [576, 196],
            [544, 198],
          ],
          5,
          "#8c2a17",
        ),
    )
  );
};

export const TECHS = {
  "War Paintings": { seed: 97, draw: warriorFace },
  "Cave Paintings": { seed: 98, draw: herdOnTheWall },
  Paint: { seed: 99, draw: shellBowls },
};
