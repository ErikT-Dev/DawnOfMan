import { ear } from "../field_parts.mjs";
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
  BRIGHT,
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
import { bulk, farHerd, fist, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs, placed } from "../shapes.mjs";
import { fish } from "../small_parts.mjs";

const boxOfShell = () => {
  const left = fist({
    at: [142, 98],
    size: 0.82,
    turn: 34,
    skin: RUST,
    light: STRAW,
    shade: BLOOD,
    elbow: [-230, 10],
  });
  const right = fist({
    at: [458, 98],
    size: 0.82,
    flip: -1,
    turn: -34,
    skin: RUST,
    light: STRAW,
    shade: BLOOD,
    elbow: [-230, 10],
  });
  const petal = (turn, colour) =>
    placed(
      300,
      288,
      1,
      turn,
      patch("M0-14C-20-34-18-58 0-78 18-58 20-34 0-14Z", colour, spray(-4, -56, 14, 26, CHALK, 1)),
    );
  const gem = (x, y, colour) =>
    patch(
      `M${x} ${y - 21}L${x + 23} ${y}L${x} ${y + 21}L${x - 23} ${y}Z`,
      colour,
      spray(x - 6, y - 8, 16, 12, CHALK, 1),
    );
  return (
    spray(300, 200, 300, 190, "#a4683a", 0.5) +
    hand(300, 40, 0.5, 0, OCHRE) +
    farHerd(
      [
        ["stag", 236, 60, 0.22],
        ["stag", 364, 60, 0.22, -1],
      ],
      CLAY,
      0.55,
    ) +
    pigment(
      patch("M-10 372C150 362 440 364 610 374V420H-10Z", SOOT) +
        patch("M152 156H448L486 202H114Z", CLAY, spray(260, 166, 140, 24, STRAW, 1)) +
        patch(
          "M118 200H482L476 384H124Z",
          BLOOD,
          spray(230, 220, 140, 60, RUST, 1) + spray(400, 380, 160, 60, SOOT, 0.9),
        ) +
        [0, 60, 120, 180, 240, 300]
          .map((turn, k) => petal(turn, k % 2 === 0 ? CREAM : BRIGHT))
          .join("") +
        shaded(oval(300, 288, 15, 15, COAL)) +
        gem(168, 242, CREAM) +
        gem(168, 334, BRIGHT) +
        gem(432, 334, CREAM) +
        shaded(oval(432, 242, 20, 18, SOOT)) +
        limb(
          [
            [104, 40, 12],
            [176, 142, 12],
          ],
          OCHRE,
        ) +
        patch("M170 134 184 126 206 176 194 182Z", "#a89c8c", spray(182, 146, 10, 16, CHALK, 1)) +
        left.paint +
        limb(
          [
            [500, 36, 12],
            [434, 132, 12],
          ],
          HIDE,
        ) +
        limbs(
          [
            [
              [432, 128, 8],
              [420, 212, 6],
            ],
            [
              [442, 134, 8],
              [444, 214, 6],
            ],
          ],
          "#8d8073",
        ) +
        gem(432, 222, CREAM) +
        right.paint,
    ) +
    fineLines(
      left.lines +
        right.lines +
        dots(
          [
            [132, 212],
            [168, 212],
            [204, 212],
            [240, 212],
            [276, 212],
            [324, 212],
            [360, 212],
            [396, 212],
            [132, 370],
            [168, 370],
            [204, 370],
            [240, 370],
            [276, 370],
            [324, 370],
            [360, 370],
            [396, 370],
            [432, 370],
            [468, 370],
          ],
          5,
          OCHRE,
        ) +
        [
          [40, 390, CREAM],
          [74, 378, OCHRE],
          [98, 396, CREAM],
          [520, 392, OCHRE],
          [552, 378, CREAM],
          [580, 396, CREAM],
        ]
          .map(([x, y, colour]) =>
            fill(`M${x - 9} ${y + 6}L${x} ${y - 8}L${x + 10} ${y + 5}Z`, colour),
          )
          .join(""),
    )
  );
};

const bundleOnTheBack = () => {
  const bearer = inPose("standing", {
    at: [318, 258],
    size: 0.92,
    skin: COAL,
    light: HIDE,
    pelt: CREAM,
    hair: "short",
    chest: [52, -58],
    head: [118, -78],
    arms: [
      [
        [70, 0],
        [34, -44],
      ],
      [
        [86, -6],
        [92, -58],
      ],
    ],
  });
  const log = (y, colour, light) =>
    limb(
      [
        [-150, y, 37],
        [140, y, 37],
      ],
      colour,
    ) +
    spray(-20, y - 11, 150, 10, light, 0.9) +
    shaded(oval(146, y, 14, 18, STRAW), spray(142, y - 5, 10, 11, CHALK, 1)) +
    oval(146, y, 4, 5, HIDE);
  const reed = (y, k) =>
    limb(
      [
        [-190 + (k % 3) * 14, y - 4, 9],
        [0, y, 11],
        [176 - (k % 2) * 22, y + 3, 6],
      ],
      k % 2 === 0 ? STRAW : OCHRE,
    );
  return (
    spray(420, 160, 240, 170, "#f0c080", 0.7) +
    hand(48, 346, 0.52, -10, BLOOD) +
    farHerd([
      ["stag", 470, 76, 0.26, -1],
      ["stag", 540, 92, 0.2, -1],
    ]) +
    pigment(
      patch("M-10 378C150 368 440 370 610 380V420H-10Z", BLOOD) +
        placed(
          250,
          134,
          1,
          -14,
          [-74, -64, -54, -44].map(reed).join("") +
            log(-20, HIDE, CLAY) +
            log(16, BLOOD, RUST) +
            log(52, EARTH, HIDE) +
            patch(
              "M-60-52C-54-84-6-96 34-84 66-74 70-54 56-40 20-34-40-34-60-52Z",
              "#8d8073",
              spray(-14, -78, 50, 22, CHALK, 1) + spray(40, -40, 50, 20, COAL, 0.6),
            ) +
            limbs(
              [
                [
                  [-88, -86, 14],
                  [-94, 0, 14],
                  [-86, 72, 14],
                ],
                [
                  [90, -80, 14],
                  [96, 0, 14],
                  [88, 72, 14],
                ],
              ],
              CREAM,
            ),
        ) +
        bearer.paint +
        patch("M496 322H566L578 386H484Z", HIDE, spray(514, 340, 30, 40, CLAY, 1)) +
        shaded(oval(531, 322, 37, 13, STRAW), spray(522, 318, 26, 8, CHALK, 1)) +
        limb(
          [
            [534, 320, 11],
            [566, 232, 10],
          ],
          OCHRE,
        ) +
        patch("M514 290 548 300 542 326 506 322Z", "#8d8073", spray(520, 298, 18, 12, CHALK, 1)),
    ) +
    fineLines(
      bearer.lines +
        oval(531, 322, 18, 6, CLAY) +
        stroke("M340 74C360 110 384 150 414 178", 6, CREAM) +
        dots(
          [
            [60, 396],
            [120, 390],
            [220, 398],
            [420, 394],
            [460, 388],
          ],
          5,
          OCHRE,
        ) +
        strokes(
          [
            [430, 384, 12, -8],
            [450, 380, 12, 6],
            [470, 392, 14, -4],
          ],
          5,
          STRAW,
        ) +
        strokes(
          [
            [448, 156, 16, -10],
            [456, 176, 18, -2],
          ],
          5,
          BLOOD,
        ),
    )
  );
};

const pouringHorn = () => {
  const loaf = (x, y, turn, size = 1) =>
    placed(
      x,
      y,
      size,
      turn,
      bulk(
        [
          [
            [-34, 0, 32],
            [0, -2, 42],
            [34, 0, 32],
          ],
        ],
        CLAY,
        { light: STRAW, shade: HIDE },
      ) +
        strokes(
          [
            [-24, -10, 10, 18],
            [-4, -13, 10, 20],
            [16, -11, 10, 18],
          ],
          6,
          CREAM,
        ),
    );
  const fish = (x, y, turn) =>
    placed(
      x,
      y,
      1,
      turn,
      bulk(
        [
          [
            [-52, 0, 9],
            [-16, 0, 38],
            [22, 0, 38],
            [50, 2, 17],
          ],
          [
            [-48, 0, 9],
            [-72, -20, 10],
          ],
          [
            [-48, 0, 9],
            [-72, 20, 10],
          ],
        ],
        "#8d8073",
        { light: CHALK, shade: SOOT },
      ) +
        stroke("M24-15Q14 0 24 15M4-10Q-4 0 4 10M-14-9Q-22 0-14 9", 4, SOOT) +
        oval(38, -5, 4, 4, COAL),
    );
  const fruit = (x, y, colour, light) =>
    shaded(oval(x, y, 23, 22, colour), spray(x - 7, y - 8, 18, 16, light, 1)) +
    limb(
      [
        [x, y - 20, 5],
        [x + 6, y - 32, 4],
      ],
      SOOT,
    );
  const ear = (turn) =>
    placed(
      384,
      170,
      1,
      turn,
      limb(
        [
          [0, 0, 7],
          [150, 0, 6],
        ],
        HIDE,
      ) +
        Array.from({ length: 7 }, (unused, k) =>
          limbs(
            [
              [
                [66 + k * 15, -3, 11],
                [80 + k * 15, -15, 6],
              ],
              [
                [66 + k * 15, 3, 11],
                [80 + k * 15, 15, 6],
              ],
            ],
            BRIGHT,
          ),
        ).join("") +
        limb(
          [
            [164, 0, 12],
            [184, 0, 5],
          ],
          BRIGHT,
        ),
    );
  return (
    spray(300, 160, 320, 180, "#f0dcae", 0.5) +
    hand(48, 356, 0.52, -10, BLOOD) +
    farHerd([
      ["stag", 300, 46, 0.24],
      ["bison", 230, 66, 0.5],
    ]) +
    pigment(
      patch("M200 420C260 350 420 330 610 340V420Z", SOOT) +
        ear(-34) +
        ear(-16) +
        ear(2) +
        patch(
          "M56 60C40 80 50 120 74 122 80 200 130 260 200 276 270 290 330 296 376 288 410 260 420 190 392 130 330 142 260 150 200 134 140 118 110 92 96 50 90 22 66 30 56 60Z",
          BLOOD,
          spray(200, 160, 170, 50, RUST, 1) + spray(230, 290, 190, 50, SOOT, 0.9),
        ) +
        placed(382, 208, 1, -8, oval(0, 0, 46, 84, OCHRE) + oval(6, 0, 34, 70, COAL)) +
        fruit(392, 172, RED_OCHRE, RUST) +
        fruit(404, 214, BRIGHT, CHALK) +
        loaf(424, 254, 34, 0.9) +
        fish(500, 272, 28) +
        fruit(388, 268, COAL, HIDE) +
        loaf(430, 322, 8) +
        fruit(364, 334, RED_OCHRE, RUST) +
        fruit(498, 330, BRIGHT, CHALK) +
        loaf(300, 370, -4) +
        fish(400, 380, 8) +
        loaf(556, 370, -8) +
        fruit(484, 384, COAL, HIDE) +
        fruit(228, 386, RED_OCHRE, RUST),
    ) +
    fineLines(
      stroke(
        "M112 100C100 124 88 130 74 134M164 128C150 170 140 210 128 238M228 142C218 190 214 240 214 278M300 146C296 200 298 250 300 290",
        9,
        OCHRE,
      ) +
        dots(
          [
            [140, 160],
            [130, 190],
            [192, 170],
            [184, 210],
            [180, 250],
            [262, 180],
            [258, 220],
            [258, 260],
            [330, 180],
            [326, 220],
            [330, 260],
          ],
          5,
          CREAM,
        ) +
        dots(
          [
            [250, 340],
            [274, 330],
            [540, 306],
            [570, 320],
          ],
          5,
          OCHRE,
        ),
    )
  );
};

export const TECHS = {
  Craftsmanship: { seed: 407, draw: boxOfShell },
  "Material Gather": { seed: 408, draw: bundleOnTheBack },
  "Food Producing": { seed: 409, draw: pouringHorn },
};
