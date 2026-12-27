import { pointsAlong } from "../crafts.mjs";
import { painted, lined, grip } from "../figures.mjs";
import {
  stroke,
  fill,
  spray,
  oval,
  dots,
  pigment,
  shaded,
  COAL,
  CREAM,
  strokes,
  fineLines,
} from "../paint.mjs";
import { placed } from "../shapes.mjs";
import { rimmed, rimmedLimbs, inked } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";
import { ear } from "../field_parts.mjs";

const raisedHoe = () => {
  const farmer = inPose("standing", {
    at: [226, 236],
    size: 1.12,
    skin: "#17100c",
    light: "#8c4a28",
    pelt: "#f0c040",
    hair: "short",
    chest: [10, -78],
    head: [34, -140],
    arms: [
      [
        [92, -112],
        [114, -178],
      ],
      [
        [82, -94],
        [84, -172],
      ],
    ],
  });
  return (
    spray(330, 170, 300, 190, "#d8743c", 0.7) +
    pigment(
      rimmed(
        [
          [534, 330, 26],
          [528, 230, 20],
          [540, 150, 15],
        ],
        "#4a1f10",
        COAL,
        7,
      ) +
        [
          [480, 136, 44],
          [530, 104, 50],
          [582, 134, 46],
          [530, 150, 48],
        ]
          .map(([x, y, r]) => oval(x, y, r + 5, r * 0.8 + 5, COAL))
          .join("") +
        [
          [480, 136, 44],
          [530, 104, 50],
          [582, 134, 46],
          [530, 150, 48],
        ]
          .map(([x, y, r], k) => oval(x, y, r, r * 0.8, k % 2 ? "#7a9a38" : "#4f7a2c"))
          .join("") +
        fill(
          "M-10 384C120 376 220 392 300 384L330 330C420 316 520 326 612 318V420H-10Z",
          "#e0a850",
        ) +
        farmer.paint +
        placed(
          48,
          2,
          1,
          0,
          rimmed(
            [
              [196, 48, 14],
              [290, 38, 15],
              [410, 56, 15],
            ],
            "#c87838",
            COAL,
            8,
          ) +
            inked(
              "M390 40 428 46 440 60 452 146C430 156 408 150 398 138L402 78 388 66Z",
              "#6a7a84",
              spray(420, 110, 20, 40, "#d8e4e8", 0.9),
              9,
            ) +
            rimmed(
              [
                [392, 48, 12],
                [422, 72, 12],
              ],
              "#f0dcb0",
              COAL,
              5,
            ) +
            rimmed(
              [
                [422, 48, 12],
                [394, 72, 12],
              ],
              "#f0dcb0",
              COAL,
              5,
            ),
        ) +
        [
          [348, 330, 20, 14],
          [388, 322, 26, 17],
          [434, 330, 20, 13],
          [320, 366, 17, 12],
        ]
          .map(([x, y, rx, ry]) => oval(x, y, rx + 4, ry + 4, COAL) + oval(x, y, rx, ry, "#a4602c"))
          .join(""),
    ) +
    fineLines(
      farmer.lines +
        stroke(
          "M356 356 376 372 366 394M430 350 446 366 480 370 492 390M540 344 530 364 552 384M396 384 416 392M60 390 80 402",
          6,
          "#6a2c10",
        ) +
        stroke("M384 268V296M362 274 370 300M410 274 400 300", 6, "#fbe8b0"),
    )
  );
};

const flintSickle = () => {
  const curve = pointsAlong([
    [214, 330],
    [140, 262],
    [122, 170],
    [178, 84],
    [286, 44],
    [392, 72],
    [448, 146],
  ]);
  const teeth = curve
    .filter((unused, k) => k > 13 && k % 4 === 0)
    .map(([x, y]) => {
      const angle = Math.atan2(196 - y, 292 - x);
      return placed(
        x + Math.cos(angle) * 22,
        y + Math.sin(angle) * 22,
        1,
        (angle * 180) / Math.PI,
        inked(
          "M-16-20 22-15 30 0 20 17-16 20Z",
          "#7a8c98",
          spray(4, -6, 20, 14, "#e4eef4", 0.9),
          6,
        ),
      );
    });
  const stalk = (x, y, turn) => {
    const top = ear(0, -76, 0.42, 0, "#e8b030", { rows: 5, bristle: 40 });
    return {
      paint: placed(
        x,
        y,
        1,
        turn,
        rimmed(
          [
            [0, 80, 8],
            [0, -76, 8],
          ],
          "#d8a030",
          COAL,
          5,
        ) + top.paint,
      ),
      lines: placed(x, y, 1, turn, top.lines),
    };
  };
  const fist = grip({
    at: [272, 366],
    size: 0.92,
    turn: -56,
    elbow: [-171, 140],
    skin: "#6a2412",
    light: "#c8683c",
  });
  const stalks = [
    stalk(300, 200, 28),
    stalk(352, 226, 62),
    stalk(268, 246, -8),
    stalk(540, 120, 40),
    stalk(520, 330, 100),
  ];
  return (
    spray(290, 200, 300, 210, "#d8a868", 0.6) +
    pigment(
      placed(
        34,
        -14,
        0.9,
        0,
        painted(stalks) +
          teeth.join("") +
          rimmed(
            [
              [232, 344, 34],
              [140, 262, 40],
              [122, 170, 38],
              [178, 84, 34],
              [286, 44, 30],
              [392, 72, 24],
              [452, 152, 9],
            ],
            "#a4501c",
            COAL,
            11,
          ) +
          rimmed(
            [
              [214, 330, 36],
              [350, 420, 40],
            ],
            "#a4501c",
            COAL,
            11,
          ) +
          fist.paint,
      ),
    ) +
    fineLines(
      placed(
        34,
        -14,
        0.9,
        0,
        lined(stalks) +
          stroke(
            "M150 268Q134 226 136 176M144 150Q152 116 182 100M212 82Q250 62 286 60",
            6,
            "#f0b068",
          ) +
          fist.lines,
      ),
    )
  );
};

const weightedStick = () => {
  const onion = (x, y, size, turn) => ({
    paint: placed(
      x,
      y,
      size,
      turn,
      rimmed(
        [
          [0, -30, 14],
          [-8, -80, 14],
          [-26, -124, 6],
        ],
        "#5a8a30",
        COAL,
        6,
      ) +
        rimmed(
          [
            [4, -30, 14],
            [14, -84, 14],
            [34, -118, 6],
          ],
          "#7aa838",
          COAL,
          6,
        ) +
        inked(
          "M0-46C14-28 46-22 44 8 40 36 16 42 0 44-16 42-40 36-44 8-46-22-14-28 0-46Z",
          "#d88a4c",
          spray(-14, 0, 24, 30, "#fbe0b0", 0.9),
          8,
        ),
    ),
    lines: placed(
      x,
      y,
      size,
      turn,
      stroke("M0-34V36M-10-24Q-28 4-14 34M10-24Q28 4 14 34", 4, "#8c3a18") +
        stroke("M-8 46-14 62M0 46V66M8 46 14 62", 5, "#f0dcb0"),
    ),
  });
  const onions = [onion(398, 262, 1.1, 26), onion(120, 300, 0.8, 0), onion(540, 304, 0.8, 0)];
  return (
    spray(300, 130, 330, 170, "#8c4a1c", 0.65) +
    pigment(
      fill(
        "M-10 236C90 226 180 234 250 240L292 330 356 306 452 226C520 232 580 226 612 232V420H-10Z",
        "#4a2210",
      ) +
        rimmedLimbs(
          [
            [
              [100, -20, 62],
              [150, 90, 54],
              [178, 158, 40],
            ],
            [
              [174, 164, 42],
              [224, 196, 38],
              [262, 196, 28],
            ],
          ],
          "#a4481f",
          COAL,
          10,
        ) +
        rimmed(
          [
            [330, 14, 25],
            [308, 200, 30],
            [290, 316, 24],
            [284, 368, 6],
          ],
          "#e0a850",
          COAL,
          10,
        ) +
        shaded(
          oval(319, 128, 84, 58, COAL) + oval(319, 128, 75, 49, "#7a6450"),
          spray(290, 106, 70, 40, "#ecdcc0", 0.9),
        ) +
        dots(
          [
            [262, 140],
            [286, 156],
            [350, 154],
            [372, 128],
            [318, 164],
            [364, 106],
          ],
          5,
          "#4a3626",
        ) +
        oval(322, 104, 26, 11, COAL) +
        rimmed(
          [
            [330, 14, 25],
            [322, 98, 27],
          ],
          "#e0a850",
          COAL,
          9,
        ) +
        painted(onions),
    ) +
    fineLines(
      lined(onions) +
        stroke("M242 188 254 200M232 184 242 198", 4, COAL) +
        strokes(
          [
            [122, 40, 34, -14],
            [130, 58, 34, -14],
          ],
          6,
          CREAM,
        ) +
        stroke("M322 40 326 62M316 214 312 240M304 262 300 286", 5, "#8c5418") +
        dots(
          [
            [60, 270],
            [210, 300],
            [180, 376],
            [440, 360],
            [470, 300],
            [360, 380],
            [70, 370],
            [580, 380],
            [230, 350],
            [420, 392],
          ],
          6,
          "#a4703c",
        ),
    )
  );
};

export const TECHS = {
  Hoe: { seed: 292, draw: raisedHoe },
  Sickle: { seed: 293, draw: flintSickle },
  "Digging Stick": { seed: 294, draw: weightedStick },
};
