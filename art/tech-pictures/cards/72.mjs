import { blaze } from "../fire_and_stones.mjs";
import { H, stroke, fill, spray, dots, pigment, COAL, strokes, fineLines } from "../paint.mjs";
import { limb, limbs, placed } from "../shapes.mjs";
import { rimmedLimbs, inked, posed, STANDING } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";

const latticeOnWall = () => {
  const blocks = [0, 1, 2, 3, 4, 5, 6].flatMap((row) =>
    Array.from({ length: 4 }, (unused, k) => [150 + k * 86 - (row % 2) * 43, 52 + row * 52]).map(
      ([x, y]) =>
        inked(
          `M${x} ${y}H${x + 80}V${y + 46}H${x}Z`,
          (x + row * 7) % 5 < 2 ? "#a89a88" : "#8a7c6c",
          spray(x + 24, y + 12, 40, 26, "#e8dcc8", 0.7),
          5,
        ),
    ),
  );
  const climber = (x, y, look, skin, pelt, arms, legs) =>
    posed({ at: [x, y], size: 1.3, look, skin, pelt, arms, legs });
  const poles = [130, 236, 342, 448];
  return (
    spray(300, 200, 320, 210, "#fbecc0", 0.6) +
    pigment(
      blocks.join("") +
        rimmedLimbs(
          [
            ...[128, 226, 324].map((y) => [
              [92, y, 13],
              [490, y - 6, 13],
            ]),
            ...poles.map((x, k) => [
              [x - 6, 404, 14],
              [x + 4, 20 + (k % 2) * 16, 11],
            ]),
          ],
          "#c2602c",
          COAL,
          7,
        ) +
        rimmedLimbs(
          [
            [
              [130, 226, 10],
              [236, 128, 9],
            ],
            [
              [448, 226, 10],
              [342, 128, 9],
            ],
            [
              [130, 400, 10],
              [236, 324, 9],
            ],
            [
              [448, 400, 10],
              [342, 324, 9],
            ],
          ],
          "#e8a848",
          COAL,
          6,
        ) +
        climber(
          290,
          84,
          1,
          COAL,
          "#c2401c",
          [
            [
              [18, -34],
              [30, -46],
            ],
            [
              [16, -14],
              [30, -20],
            ],
          ],
          STANDING.legs,
        ) +
        climber(
          184,
          172,
          1,
          "#7a2414",
          "#f8f0dc",
          [
            [
              [16, -46],
              [30, -70],
            ],
            [
              [-14, -20],
              [-20, -8],
            ],
          ],
          STANDING.legs,
        ) +
        climber(
          394,
          268,
          -1,
          COAL,
          "#e8a030",
          [
            [
              [16, -48],
              [26, -74],
            ],
            [
              [-12, -48],
              [-20, -72],
            ],
          ],
          [
            [
              [12, 10],
              [2, 30],
            ],
            [
              [-10, 18],
              [-8, 42],
            ],
          ],
        ) +
        climber(
          544,
          350,
          -1,
          "#7a2414",
          COAL,
          [
            [
              [18, -40],
              [30, -66],
            ],
            [
              [16, -30],
              [32, -56],
            ],
          ],
          STANDING.legs,
        ) +
        inked("M486 180H530L522 220H494Z", "#7a2414", "", 5),
    ) +
    fineLines(
      stroke("M508 178V20M500 24 516 24M508 220 506 300", 5, COAL) +
        strokes(
          poles.flatMap((x) =>
            [128, 226, 324].flatMap((y) => [
              [x - 11, y - 12, 22, 20],
              [x + 11, y - 12, -22, 20],
            ]),
          ),
          5,
          "#f8f0dc",
        ),
    )
  );
};

const pillarUnderRoof = () => {
  const child = inPose("standing", {
    at: [452, 314],
    size: 0.56,
    look: -1,
    skin: "#7a2414",
    light: "#e08a50",
    pelt: "#e8a030",
    hair: "short",
    arms: [
      [
        [24, -46],
        [66, -66],
      ],
      [
        [30, -30],
        [72, -40],
      ],
    ],
  });
  return (
    spray(300, 240, 260, 180, "#8a5a34", 0.6) +
    pigment(
      inked(
        "M-14-14H614V52C560 62 480 54 420 60S240 52 160 60 40 52 -14 60Z",
        "#5a4a40",
        spray(300, 20, 320, 40, "#b0a090", 0.7),
        8,
      ) +
        inked(
          "M164 62C240 56 360 56 436 62L428 132C400 142 380 142 372 150L380 392H220L228 150C220 142 200 142 172 132Z",
          "#b8582c",
          spray(260, 200, 60, 190, "#f0a868", 0.8) + spray(372, 280, 30, 150, "#4a1c0e", 0.8),
          9,
        ) +
        fill("M-14 390C140 380 440 398 614 386V420H-14Z", "#4a2414") +
        child.paint,
    ) +
    fineLines(
      child.lines +
        stroke(
          "M60 56C70 30 62 10 74-6M190 54C180 30 196 14 188-6M330 54C342 34 330 12 340-6M500 56C492 30 508 14 500-6",
          6,
          "#1c1410",
        ) +
        stroke("M300 62 292 84 304 100 294 122M392 64 386 86 396 104", 5, "#4a1c0e") +
        stroke(
          "M182 104H418M246 330 264 310 282 330 300 310 318 330 336 310 354 330M246 354 264 334 282 354 300 334 318 354 336 334 354 354",
          8,
          "#f4e0b8",
        ) +
        placed(
          290,
          250,
          1.02,
          0,
          limbs(
            [
              [
                [-40, 0, 24],
                [30, -4, 24],
              ],
              [
                [30, -8, 22],
                [62, -14, 9],
              ],
              [
                [36, -14, 9],
                [40, -32, 4],
              ],
              [
                [-34, 4, 9],
                [-46, 34, 6],
              ],
              [
                [24, 4, 9],
                [30, 34, 6],
              ],
              [
                [-44, -4, 14],
                [-84, -20, 16],
              ],
              [
                [34, -16, 8],
                [32, -34, 4],
              ],
            ],
            "#17100c",
          ),
        ),
    )
  );
};

const greenVeinTunnel = () => {
  const tunnel =
    "M-14 48C90 60 150 110 240 160 340 210 440 250 560 250 600 262 600 372 560 382 440 392 320 344 220 296 130 250 60 200-14 184Z";
  const carrier = (x, y, skin, pelt) =>
    posed({
      at: [x, y],
      size: 1.32,
      look: -1,
      skin,
      pelt,
      chest: [12, -28],
      head: [20, -45],
      arms: [
        [
          [20, -14],
          [6, -34],
        ],
      ],
      legs: [
        [
          [14, 14],
          [18, 38],
        ],
        [
          [-8, 18],
          [-20, 36],
        ],
      ],
    }) +
    placed(
      x + 6,
      y - 52,
      1,
      24,
      fill("M-24-14H24L16 24H-16Z", "#e8b050", `stroke="#17100c" stroke-width="4"`) +
        dots(
          [
            [-15, -18],
            [0, -23],
            [14, -18],
          ],
          10,
          "#2fa08a",
        ),
    );
  const vein = (points) =>
    limb(points, "#17100c") +
    limb(
      points.map(([x, y, w]) => [x, y, w - 8]),
      "#2fa08a",
    );
  return (
    pigment(
      vein([
        [130, -10, 20],
        [200, 50, 32],
        [300, 90, 26],
        [400, 60, 36],
        [500, 110, 28],
        [620, 90, 22],
      ]) +
        vein([
          [300, 90, 22],
          [350, 150, 26],
          [440, 190, 18],
        ]) +
        vein([
          [500, 110, 20],
          [530, 170, 24],
          [580, 200, 14],
        ]) +
        vein([
          [-10, 260, 22],
          [70, 290, 32],
          [150, 340, 28],
          [230, 366, 34],
          [330, 410, 20],
        ]) +
        vein([
          [70, 290, 20],
          [60, 350, 24],
          [90, 410, 14],
        ]) +
        inked(
          tunnel,
          "#2a1a12",
          spray(520, 320, 150, 100, "#f08a30", 0.95) + spray(40, 110, 130, 90, "#e8c890", 0.7),
          8,
        ) +
        carrier(82, 142, "#e08a48", "#f4e8cc") +
        carrier(196, 200, "#c86a34", "#c2401c") +
        carrier(312, 258, "#e08a48", "#f4e8cc") +
        posed({
          at: [440, 324],
          size: 1.32,
          skin: "#c86a34",
          pelt: "#e8b050",
          ...STANDING,
          chest: [8, -28],
          head: [14, -47],
          arms: [
            [
              [22, -44],
              [38, -58],
            ],
            [
              [20, -30],
              [38, -48],
            ],
          ],
        }) +
        limb(
          [
            [482, 244 + 20, 7],
            [508, 300, 7],
          ],
          "#e8b050",
        ) +
        limb(
          [
            [492, 306, 12],
            [528, 294, 5],
          ],
          "#a8a098",
        ) +
        blaze(556, 374, 0.8),
    ) +
    fineLines(
      dots(
        [
          [208, 34],
          [300, 88],
          [408, 58],
          [506, 104],
          [72, 290],
          [156, 340],
          [236, 364],
          [350, 148],
          [532, 168],
        ],
        6,
        "#a8f0dc",
      ) + stroke("M176 30 200 44M380 66 420 56M96 302 126 322M206 362 250 368", 4, "#a8f0dc"),
    )
  );
};

export const TECHS = {
  Scaffolding: { seed: 211, draw: latticeOnWall },
  "Support Column": { seed: 212, draw: pillarUnderRoof },
  "Copper Mine": { seed: 213, draw: greenVeinTunnel },
};
