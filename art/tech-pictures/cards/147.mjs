import { face } from "../figures.mjs";
import {
  stroke,
  fill,
  spray,
  oval,
  dots,
  pigment,
  COAL,
  CREAM,
  strokes,
  fineLines,
} from "../paint.mjs";
import { around } from "../shapes.mjs";
import { rimmedLimbs, inked, posed, STANDING } from "../small_parts.mjs";
import { bar, box } from "../workshop_parts.mjs";
import { townsman } from "../trade_parts.mjs";

const sunStaff = () => {
  const priest = townsman(424, 356, 1.13, -1, {
    robe: "#f0b428",
    trim: "#c8281a",
    skin: "#8a4420",
    hair: "short",
    cap: inked(
      "M-26-208C-34-262-10-286 4-306 20-286 40-262 34-208Z",
      "#f8f0dc",
      stroke("M-30-224H38M-24-250H32", 9, "#c8281a"),
      8,
    ),
    arms: [
      [
        [-40, -150],
        [-62, -190],
      ],
      [
        [50, -134],
        [96, -150],
      ],
    ],
  });
  const crowd = [28, 84, 140, 196, 252, 540, 588].map((x, k) => {
    const y = 372 + (k % 2) * 14;
    const colour = ["#7a3c1c", "#a85a30", "#5a2c14"][k % 3];
    return (
      rimmedLimbs(
        [-1, 1].map((side) => [
          [x + side * 14, y + 24, 15],
          [x + side * 21, y - 16, 12],
          [x + side * 17, y - 52, 11],
        ]),
        colour,
        COAL,
        6,
      ) +
      oval(x, y + 44, 27, 30, COAL) +
      oval(x, y + 46, 22, 27, ["#2c7a9a", "#c8281a", "#5a8a34"][k % 3]) +
      oval(x, y, 17, 19, COAL)
    );
  });
  return (
    spray(310, 80, 230, 170, "#ffd040", 1) +
    pigment(
      strokes(
        around(16, 310, 70, 74, 74).map(([x, y]) => [x, y, (x - 310) * 0.42, (y - 70) * 0.42]),
        15,
        "#e88a14",
      ) +
        bar(310, 110, 310, 372, 15, "#8a4a20") +
        oval(310, 70, 61, 61, COAL) +
        oval(310, 70, 53, 53, "#f8c020") +
        spray(296, 54, 40, 40, "#fffbd0", 1) +
        box(330, 356, 170, 60, "#a89a88", "", 10) +
        priest.paint,
    ) +
    fineLines(
      priest.lines +
        stroke(
          "M274 70a36 36 0 1 1 72 0a36 36 0 1 1-72 0M294 70a16 16 0 1 1 32 0a16 16 0 1 1-32 0",
          7,
          "#c8281a",
        ) +
        dots(around(9, 417, 170, 30, 14, 0.2, 3.1), 6, "#2c8ab0"),
    ) +
    pigment(crowd.join(""))
  );
};

const kneelingKing = () => {
  const stoneGrey = "#5a7a88";
  const skin = "#b8683a";
  const king = face({
    at: [452, 268],
    size: 0.88,
    look: -1,
    turn: -14,
    skin,
    light: "#ffc890",
    hair: "short",
  });
  return (
    spray(210, 170, 260, 220, "#ff8a30", 0.95) +
    pigment(
      inked(
        "M30 402V366H62V200C28 196 24 130 66 120 60 40 120 8 194 8S328 40 322 120C364 130 360 196 326 200V366H358V402Z",
        stoneGrey,
        spray(150, 90, 90, 120, "#c8e4ec", 0.9) + spray(320, 300, 70, 160, "#1c2c38", 0.8),
        15,
      ) +
        fill(
          "M86 84C120 60 150 70 176 90L170 104C144 90 118 88 92 104ZM302 84C268 60 238 70 212 90L218 104C244 90 270 88 296 104Z",
          "#22323c",
        ) +
        oval(134, 122, 31, 21, COAL) +
        oval(254, 122, 31, 21, COAL) +
        oval(134, 122, 22, 13, "#ff5a14") +
        oval(254, 122, 22, 13, "#ff5a14") +
        oval(134, 122, 9, 8, "#fff4a0") +
        oval(254, 122, 9, 8, "#fff4a0") +
        inked("M180 110H208L226 168H162Z", "#7a9aa8", "", 8) +
        inked("M106 194H282V252H106Z", "#1c0c0a", spray(194, 240, 80, 40, "#ff5a14", 1), 11) +
        [0, 1, 2, 3, 4]
          .map(
            (k) =>
              fill(`M${112 + k * 34} 196h28l-14 26Z`, CREAM) +
              fill(`M${128 + k * 30} 250h26l-13-22Z`, CREAM),
          )
          .join("") +
        rimmedLimbs(
          [-1, 1].map((side) => [
            [194 + side * 116, 286, 34],
            [194 + side * 84, 326, 32],
            [194 + side * 20, 316, 26],
          ]),
          "#6a8a98",
        ) +
        bar(60, 18, 328, 18, 17, "#f0b828") +
        inked(
          "M420 292C470 286 520 300 548 340L586 402H396C390 372 420 350 412 326Z",
          "#7a1c8a",
          spray(490, 330, 60, 40, "#d880e8", 0.8),
          11,
        ) +
        stroke("M396 392H584", 15, "#f8f0dc") +
        king.paint +
        inked("M424 244 420 206 440 224 452 198 468 220 488 200 486 240Z", "#f8c828", "", 8) +
        rimmedLimbs(
          [
            [
              [446, 316, 26],
              [408, 348, 22],
              [380, 320, 16],
            ],
          ],
          "#7a1c8a",
        ) +
        oval(376, 312, 13, 13, COAL) +
        oval(376, 312, 9, 9, skin) +
        [
          [376, 392],
          [346, 396],
          [360, 376],
        ]
          .map(([x, y]) => oval(x, y, 18, 11, COAL) + oval(x, y, 13, 7, "#f8c828"))
          .join(""),
    ) +
    fineLines(king.lines)
  );
};

const steepPyramid = () => {
  const levels = Array.from({ length: 6 }, (unused, k) => {
    const half = 66 + k * 37;
    return box(
      300 - half,
      118 + k * 49,
      half * 2,
      49,
      k % 2 ? "#d8b888" : "#ecd4a4",
      spray(250, 130 + k * 49, half * 0.7, 30, "#fff8e0", 0.7),
      9,
    );
  });
  const climber = (x, y, size, look, skin, pelt, arms) =>
    posed({ at: [x, y], size, look, skin, pelt, ...STANDING, arms });
  return (
    spray(300, 80, 240, 130, "#ff7a1c", 1) +
    pigment(
      oval(480, 74, 53, 53, "#ff9a1c") +
        oval(480, 74, 42, 42, COAL) +
        strokes(
          around(12, 480, 74, 62, 62).map(([x, y]) => [x, y, (x - 480) * 0.3, (y - 74) * 0.3]),
          8,
          "#ff9a1c",
        ) +
        levels.join("") +
        inked(
          "M268 118H332L364 416H236Z",
          "#a86a3a",
          stroke(
            Array.from({ length: 16 }, (unused, k) => `M230 ${132 + k * 18}H370`).join(""),
            6,
            "#5a2c14",
          ),
          9,
        ) +
        box(246, 32, 12, 80, "#ecd4a4", "", 7) +
        box(342, 32, 12, 80, "#ecd4a4", "", 7) +
        inked("M228 34 300 0 372 34Z", "#2c8a7a", "", 8) +
        climber(300, 74, 0.86, 1, "#1c100c", "#f0c030", [
          [
            [-14, -44],
            [-20, -62],
          ],
          [
            [16, -44],
            [22, -62],
          ],
        ]) +
        climber(300, 214, 1.12, 1, "#fbf4e4", "#fbf4e4", [
          [
            [10, -14],
            [14, -4],
          ],
        ]) +
        climber(262, 236, 1.12, 1, "#1c100c", "#c8281a", [
          [
            [16, -26],
            [28, -24],
          ],
        ]) +
        climber(340, 236, 1.12, -1, "#1c100c", "#c8281a", [
          [
            [16, -26],
            [28, -24],
          ],
        ]) +
        [48, 552]
          .map(
            (x) =>
              inked(
                `M${x - 32} 318H${x + 32}L${x + 22} 398H${x - 22}Z`,
                "#c8281a",
                stroke(`M${x - 28} 334 ${x - 10} 384 ${x + 6} 334 ${x + 22} 384`, 6, CREAM),
                9,
              ) +
              oval(x, 318, 34, 11, COAL) +
              oval(x, 318, 28, 7, CREAM),
          )
          .join(""),
    )
  );
};

export const TECHS = {
  "Religious Leader": { seed: 438, draw: sunStaff },
  "Religious Power": { seed: 439, draw: kneelingKing },
  "Human Sacrifice": { seed: 440, draw: steepPyramid },
};
