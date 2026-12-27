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
import { limb, limbs, within, placed, around } from "../shapes.mjs";
import { rimmed, rimmedLimbs, inked } from "../small_parts.mjs";

const wovenFunnel = () => {
  const levels = [-1, -0.72, -0.4, 0, 0.4, 0.72, 1];
  const half = (x) => 128 - ((x + 190) / 440) * 108;
  const hoops = [-190, -120, -50, 20, 90, 160, 220];
  const cone = "M-190-128 250-20V20L-190 128C-232 90-232-90-190-128Z";
  const swimming = (x, y, size, turn, colour, marks) =>
    placed(
      x,
      y,
      size,
      turn,
      inked(
        "M-44 0C-24-22 14-24 40 0 14 24-24 22-44 0ZM-36 0-66-20-58 0-66 20Z",
        colour,
        spray(0, -12, 36, 10, "#fbe8c0", 0.7),
        4,
      ) +
        stroke("M-14-12V12M2-14V14", 4, marks) +
        dots([[24, -4]], 3.6, COAL),
    );
  return (
    pigment(
      fill(
        "M-10 54C70 38 130 66 200 50S360 40 430 54 540 40 612 50V372C520 388 460 364 380 378S230 366 150 380 50 366-10 376Z",
        "#1f6a70",
      ) +
        spray(120, 230, 160, 130, "#6ac0c0", 0.7) +
        placed(
          330,
          214,
          1,
          -10,
          inked(cone, "#17343a", "", 8) +
            oval(-190, 0, 38, 126, "#0e2024", `stroke="#17100c" stroke-width="6"`),
        ) +
        swimming(166, 238, 1.15, -8, "#e8843c", "#8c2a17") +
        placed(
          330,
          214,
          1,
          -10,
          limbs(
            levels.map((k) => [
              [-190 + (1 - Math.abs(k)) * 36, k * 124, 9],
              [250, k * 20, 7],
            ]),
            "#e8b84c",
          ) +
            stroke(
              hoops
                .map(
                  (x) =>
                    `M${x} ${-half(x)}C${x + 30} ${-half(x) * 0.6} ${x + 30} ${half(x) * 0.6} ${x} ${half(x)}`,
                )
                .join(""),
              8,
              "#c2702c",
            ) +
            stroke("M-190-126C-236-90-236 90-190 126", 12, "#f0cc70") +
            limb(
              [
                [250, 0, 44],
                [262, 0, 40],
              ],
              "#8c2a17",
            ),
        ) +
        swimming(56, 262, 1, -6, "#f0c040", "#8c2a17") +
        swimming(84, 160, 0.95, 14, "#e8843c", "#8c2a17") +
        swimming(66, 336, 0.8, -16, "#f4e8cc", "#8c2a17") +
        swimming(316, 214, 0.9, -8, "#f0c040", "#8c2a17") +
        limbs(
          [
            [
              [516, 390, 9],
              [510, 280, 7],
            ],
            [
              [546, 394, 9],
              [548, 250, 7],
            ],
            [
              [578, 390, 9],
              [586, 290, 7],
            ],
          ],
          "#2a3a18",
        ) +
        limbs(
          [
            [
              [548, 260, 17],
              [548, 236, 15],
            ],
            [
              [510, 290, 16],
              [509, 268, 14],
            ],
          ],
          "#5a2814",
        ),
    ) +
    fineLines(
      stroke(
        "M30 90C52 78 70 102 94 90M470 84C492 72 510 96 534 84M250 350C272 338 290 362 314 350M420 330C440 320 456 340 478 330",
        6,
        "#c8e8e0",
      ),
    )
  );
};

const zigzagBasket = () => {
  const basket =
    "M116 172H484C482 262 452 344 404 382 340 396 260 396 196 382 148 344 118 262 116 172Z";
  const zigzag = (y, tall, width, colour) =>
    stroke(
      `M90 ${y}${Array.from({ length: 12 }, (unused, k) => `L${108 + k * 36} ${y + (k % 2 ? 0 : -tall)}`).join("")}`,
      width,
      colour,
    );
  const handle = (side) =>
    rimmed(
      [
        [300 + side * 176, 178, 20],
        [300 + side * 214, 116, 20],
        [300 + side * 176, 62, 20],
        [300 + side * 124, 88, 20],
        [300 + side * 112, 168, 20],
      ],
      "#a4341a",
      COAL,
      9,
    );
  return (
    spray(300, 230, 300, 200, "#fbecc0", 0.7) +
    pigment(
      handle(-1) +
        handle(1) +
        inked(
          basket,
          "#8c2a17",
          within(
            fill(basket, "#000"),
            zigzag(258, 40, 22, "#f8f0dc") +
              zigzag(316, 40, 22, "#17100c") +
              zigzag(368, 40, 20, "#f8f0dc"),
          ) + spray(180, 280, 70, 120, "#f0a068", 0.35),
          9,
        ) +
        oval(300, 172, 190, 34, COAL) +
        oval(300, 172, 182, 27, "#c86a34") +
        oval(300, 176, 164, 19, "#2a0f08") +
        limbs(
          [
            [
              [18, 398, 8],
              [110, 330, 6],
            ],
            [
              [36, 404, 8],
              [76, 300, 6],
            ],
            [
              [10, 372, 7],
              [120, 372, 6],
            ],
          ],
          "#5a6a2a",
        ) +
        rimmedLimbs(
          [
            [
              [620, 380, 58],
              [566, 320, 46],
              [530, 268, 38],
            ],
            [
              [526, 270, 18],
              [484, 248, 14],
            ],
            [
              [532, 250, 18],
              [492, 224, 14],
            ],
            [
              [520, 288, 17],
              [480, 276, 13],
            ],
          ],
          "#c86a34",
          COAL,
          8,
        ),
    ) +
    fineLines(
      within(
        fill(basket, "#000"),
        stroke(
          Array.from({ length: 13 }, (unused, k) => `M${120 + k * 30} 196V392`).join("") +
            Array.from({ length: 10 }, (unused, k) => `M100 ${208 + k * 18}H500`).join(""),
          2.6,
          "#3a0e08",
        ),
      ) +
        strokes(
          [
            [578, 354, 30, -22],
            [566, 336, 30, -22],
          ],
          6,
          CREAM,
        ),
    )
  );
};

const birchPail = () => {
  const pail = "M238 160H538L500 384H276Z";
  const marks = [
    [262, 210, 44],
    [340, 190, 30],
    [300, 300, 40],
    [360, 250, 50],
    [420, 340, 34],
    [316, 356, 30],
    [272, 254, 20],
  ];
  return (
    spray(380, 250, 240, 200, "#c8783c", 0.8) +
    pigment(
      shaded(
        limb(
          [
            [96, -14, 116],
            [90, 200, 124],
            [96, 424, 140],
          ],
          "#f4ecdc",
        ),
        spray(150, 200, 40, 240, "#6a5a4c", 0.95),
      ) +
        strokes(
          [
            [44, 50, 52, 3],
            [92, 104, 46, -3],
            [40, 160, 38, 2],
            [84, 214, 60, 2],
            [38, 270, 50, -2],
            [100, 330, 46, 3],
            [50, 376, 40, 0],
          ],
          9,
          COAL,
        ) +
        rimmed(
          [
            [262, 166, 11],
            [290, 60, 11],
            [388, 22, 12],
            [486, 60, 11],
            [514, 166, 11],
          ],
          "#c2702c",
          COAL,
          7,
        ) +
        around(15, 388, 146, 120, 20, Math.PI, Math.PI * 2)
          .concat([
            [300, 148],
            [336, 142],
            [372, 148],
            [410, 140],
            [446, 148],
            [480, 146],
            [352, 118],
            [420, 116],
            [388, 104],
          ])
          .map(([x, y]) => oval(x, y, 20, 19, COAL) + oval(x, y, 16, 15, "#c2281c"))
          .join("") +
        inked(pail, "#f4ecdc", spray(270, 270, 50, 130, "#b09078", 0.7), 9) +
        inked("M430 160H538L500 384H470Z", "#c87a44", spray(490, 200, 40, 70, "#f0b878", 0.7), 7) +
        rimmed(
          [
            [232, 164, 19],
            [544, 164, 19],
          ],
          "#8c4a1c",
          COAL,
          7,
        ),
    ) +
    fineLines(
      strokes(
        marks.map(([x, y, w]) => [x, y, w, 2]),
        7,
        "#2a1a12",
      ) +
        stroke("M430 160 470 384", 5, COAL) +
        strokes(
          [0, 1, 2, 3, 4, 5].map((k) => [418 + k * 6.4, 196 + k * 32, 38, 12]),
          8,
          "#a4281a",
        ) +
        strokes(
          [0, 1, 2, 3, 4, 5].map((k) => [418 + k * 6.4, 208 + k * 32, 38, -12]),
          8,
          "#a4281a",
        ) +
        dots(
          [
            [294, 142],
            [330, 136],
            [366, 142],
            [404, 134],
            [440, 142],
            [346, 112],
            [414, 110],
            [382, 98],
          ],
          4,
          "#f8c0a8",
        ),
    )
  );
};

export const TECHS = {
  "Fish Trap": { seed: 217, draw: wovenFunnel },
  "Woven Basket": { seed: 218, draw: zigzagBasket },
  "Tree Bark Basket": { seed: 219, draw: birchPail },
};
