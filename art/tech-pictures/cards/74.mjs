import { ground } from "../background.mjs";
import { openHand } from "../figures.mjs";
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
import { farHerd, mirrored, patch } from "../patches.mjs";
import { around, limb, limbs, within } from "../shapes.mjs";
import { fish } from "../small_parts.mjs";

const wovenFunnel = () => {
  const mouth = [128, 214];
  const rods = Array.from({ length: 9 }, (unused, k) => [
    [mouth[0] + Math.sin((k * Math.PI) / 8) * 26, 92 + k * 31, 10],
    [360, 168 + k * 13, 9],
    [556, 208 + k * 4, 8],
  ]);
  const hoops = [
    [210, 100, 24],
    [290, 82, 20],
    [366, 62, 16],
    [438, 44, 12],
    [500, 30, 8],
  ];
  const stakes = [
    [36, 40],
    [78, 26],
    [470, 330],
    [512, 344],
    [554, 336],
  ];
  return (
    spray(300, 200, 330, 200, "#c8a888", 0.5) +
    farHerd([
      ["stag", 360, 30, 0.2],
      ["stag", 404, 36, 0.16],
      ["bison", 500, 34, 0.36, -1],
    ]) +
    hand(50, 388, 0.42, -10, BLOOD) +
    pigment(
      patch(
        "M-10 70C80 52 180 78 300 66S520 60 612 76V356C520 344 420 368 300 356S90 372-10 352Z",
        SOOT,
        spray(300, 210, 330, 60, HIDE, 0.7),
      ) +
        limbs(
          stakes.map(([x, y]) => [
            [x, y, 12],
            [x + 4, y + 70, 13],
          ]),
          CLAY,
        ) +
        patch("M128 92C96 130 92 300 128 340 172 310 176 122 128 92Z", COAL) +
        limbs(rods, OCHRE) +
        limbs(
          hoops.map(([x, half, bow]) => [
            [x, 218 - half, 11],
            [x + bow, 218, 12],
            [x, 218 + half, 11],
          ]),
          BLOOD,
        ) +
        limb(
          [
            [128, 92, 16],
            [88, 214, 17],
            [128, 340, 16],
          ],
          STRAW,
        ) +
        limb(
          [
            [548, 204, 20],
            [572, 224, 26],
            [548, 244, 20],
          ],
          RED_OCHRE,
        ) +
        fish(56, 160, 1.05, 14, CHALK, BLOOD) +
        fish(48, 274, 1.05, -10, RUST, CREAM) +
        fish(196, 222, 1.15, 4, CHALK, BLOOD) +
        fish(330, 216, 0.95, -4, RUST, CREAM),
    ) +
    fineLines(
      strokes(
        [
          [200, 86, 70, 0],
          [310, 92, 90, 4],
          [450, 90, 60, -2],
          [540, 110, 50, 4],
          [230, 342, 80, -2],
          [360, 330, 80, 4],
          [540, 280, 50, 0],
          [6, 220, 36, 0],
          [20, 112, 40, 4],
          [10, 330, 50, 0],
          [430, 118, 50, 0],
        ],
        6,
        BONE,
      ) +
        stroke("M572 214 600 200M574 226 604 232", 6, STRAW) +
        dots(
          [
            [88, 214],
            [100, 150],
            [100, 280],
          ],
          5,
          BLOOD,
        ),
    )
  );
};

const zigzagBasket = () => {
  const body = "M66 142H470C474 220 440 330 396 384 340 400 200 400 144 384 98 330 62 220 66 142Z";
  const zigzag = (y, width, colour) =>
    stroke(
      `M46 ${y}${Array.from(
        { length: 9 },
        (unused, k) => `l26 ${k % 2 ? 30 : -30}l26 ${k % 2 ? -30 : 30}`,
      )
        .join("")
        .replaceAll("l26 30l26 -30", "l26 -30l26 30")}`,
      width,
      colour,
    );
  const weaver = openHand({
    at: [486, 262],
    size: 0.86,
    turn: -62,
    flip: 1,
    skin: COAL,
    light: HIDE,
    long: 200,
  });
  return (
    spray(270, 210, 320, 210, "#f8e4a8", 0.55) +
    hand(48, 50, 0.54, -10, BLOOD) +
    farHerd([
      ["stag", 540, 60, 0.24, -1],
      ["stag", 488, 74, 0.18, -1],
    ]) +
    pigment(
      limbs(
        mirrored(
          [
            [96, 140, 28],
            [80, 60, 27],
            [130, 26, 26],
            [176, 70, 25],
            [170, 132, 24],
          ],
          268,
        ),
        HIDE,
      ) +
        patch(
          body,
          BLOOD,
          within(
            fill(body, COAL),
            zigzag(206, 26, CREAM) + zigzag(268, 26, COAL) + zigzag(330, 26, OCHRE),
          ) +
            spray(450, 300, 60, 160, SOOT, 0.75) +
            spray(268, 404, 190, 40, SOOT, 0.8),
        ) +
        shaded(oval(268, 142, 206, 32, HIDE), spray(180, 124, 120, 14, CLAY, 0.9)) +
        oval(268, 146, 178, 22, COAL) +
        weaver.paint +
        ground(402, EARTH),
    ) +
    fineLines(
      weaver.lines +
        within(
          fill(body, COAL),
          Array.from({ length: 11 }, (unused, row) =>
            strokes(
              Array.from({ length: 21 }, (none, k) => [
                58 + k * 21 + (row % 2) * 10,
                180 + row * 20,
                10,
                0,
              ]),
              4,
              row % 2 ? SOOT : RUST,
            ),
          ).join(""),
        ) +
        strokes(
          around(24, 268, 142, 194, 28).map(([x, y]) => [x - 5, y - 4, 10, 8]),
          5,
          STRAW,
        ) +
        strokes(
          [
            [90, 70, 14, -6],
            [86, 100, 16, -4],
            [112, 40, 10, 12],
            [434, 70, 14, 6],
            [436, 100, 14, 4],
            [414, 40, 10, -10],
          ],
          5,
          STRAW,
        ) +
        stroke("M470 200C500 176 530 190 560 160M466 220C510 210 540 220 584 196", 6, HIDE) +
        stroke("M20 396 60 340M36 398 40 334M54 398 24 350", 6, HIDE),
    )
  );
};

const birchPail = () => {
  const berries = [
    [262, 138],
    [300, 130],
    [338, 126],
    [376, 126],
    [414, 130],
    [452, 136],
    [488, 142],
    [282, 112],
    [320, 102],
    [358, 98],
    [396, 98],
    [434, 106],
    [466, 116],
    [340, 76],
    [378, 70],
    [414, 78],
  ];
  return (
    spray(360, 210, 280, 200, "#b8864e", 0.75) +
    hand(188, 62, 0.58, -8, OCHRE) +
    farHerd(
      [
        ["stag", 190, 210, 0.26],
        ["bison", 186, 300, 0.4],
      ],
      CLAY,
      0.55,
    ) +
    pigment(
      patch(
        "M20-10H122C116 130 126 280 134 420H16C24 280 14 130 20-10Z",
        CREAM,
        spray(120, 200, 40, 240, HIDE, 0.8) + spray(20, 200, 20, 240, CLAY, 0.7),
      ) +
        limb(
          [
            [250, 150, 18],
            [270, 50, 18],
            [376, 10, 19],
            [482, 50, 18],
            [502, 150, 18],
          ],
          OCHRE,
        ) +
        berries
          .map(([x, y]) =>
            shaded(
              oval(x, y, 22, 21, RED_OCHRE),
              spray(x - 6, y - 8, 14, 12, STRAW, 0.7) + spray(x + 6, y + 14, 18, 12, SOOT, 0.7),
            ),
          )
          .join("") +
        patch(
          "M238 156 430 156 412 384 262 384Z",
          CREAM,
          spray(250, 270, 30, 130, CLAY, 0.6) + spray(340, 384, 110, 24, CLAY, 0.8),
        ) +
        patch("M426 156 520 156 484 380 408 384Z", CLAY, spray(520, 270, 50, 130, SOOT, 0.85)) +
        limb(
          [
            [224, 156, 24],
            [376, 164, 26],
            [532, 154, 24],
          ],
          HIDE,
        ) +
        ground(396, CLAY),
    ) +
    fineLines(
      strokes(
        [
          [24, 40, 40, 2],
          [70, 86, 44, 0],
          [22, 140, 50, 0],
          [60, 196, 52, 2],
          [22, 248, 40, 0],
          [70, 300, 50, 0],
          [26, 356, 46, 0],
          [84, 20, 26, 0],
        ],
        8,
        COAL,
      ) +
        strokes(
          [
            [262, 206, 40, 2],
            [330, 194, 34, 2],
            [280, 256, 26, 0],
            [340, 244, 52, 0],
            [290, 304, 46, 2],
            [358, 330, 30, 0],
            [280, 354, 28, 0],
          ],
          7,
          COAL,
        ) +
        [190, 226, 262, 298, 334, 366]
          .map((y, k) =>
            stroke(`M${412 - k * 3} ${y - 10}l28 20M${440 - k * 3} ${y - 10}l-28 20`, 7, BLOOD),
          )
          .join("") +
        strokes(
          [
            [240, 150, 10, 12],
            [280, 154, 10, 12],
            [320, 156, 10, 12],
            [360, 158, 10, 12],
            [400, 158, 10, 12],
            [440, 156, 10, 12],
            [480, 154, 10, 12],
            [514, 150, 10, 12],
          ],
          5,
          STRAW,
        ),
    )
  );
};

export const TECHS = {
  "Fish Trap": { seed: 217, draw: wovenFunnel },
  "Woven Basket": { seed: 218, draw: zigzagBasket },
  "Tree Bark Basket": { seed: 219, draw: birchPail },
};
