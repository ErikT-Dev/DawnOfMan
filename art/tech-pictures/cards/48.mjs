import { person } from "../figures.mjs";
import { flame } from "../fire_and_stones.mjs";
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
import { BLOOD, BONE, CHALK, CLAY, COAL, CREAM, HIDE, RED_OCHRE, RUST, SOOT } from "../palette.mjs";
import { farHerd, fist, patch } from "../patches.mjs";
import { limb, limbs, placed } from "../shapes.mjs";

const chalkShaft = () => {
  const nodule = (x, y, size, turn) =>
    placed(
      x,
      y,
      size,
      turn,
      shaded(
        fill("M-30 2C-34-16-14-22-4-14 8-26 32-18 32-2 34 14 14 20 2 14-12 24-28 18-30 2Z", COAL),
        spray(-8, -8, 16, 9, "#8e9a9c", 0.9),
      ),
    );
  const digger = person({
    size: 0.72,
    skin: "#e07a3c",
    light: "#fbd08c",
    pelt: "#8c2a17",
    hair: "short",
    look: 1,
    hip: [292, 338],
    chest: [306, 280],
    head: [330, 240],
    arms: [
      [
        [352, 290],
        [376, 264],
      ],
      [
        [340, 306],
        [364, 282],
      ],
    ],
    legs: [
      [
        [318, 356],
        [300, 392],
        [320, 396],
      ],
      [
        [276, 366],
        [256, 392],
        [236, 392],
      ],
    ],
  });
  return (
    spray(130, 220, 170, 200, "#fffaf0", 0.6) +
    spray(490, 220, 170, 200, "#fffaf0", 0.6) +
    pigment(
      shaded(
        fill(
          "M-10 50C60 40 140 54 226 48V84C150 92 80 80-10 90ZM374 48C450 40 520 54 610 46V86C540 92 450 80 374 86Z",
          "#7a3a1c",
        ),
        spray(120, 50, 140, 18, "#c8862c", 0.9) + spray(480, 50, 140, 18, "#c8862c", 0.9),
      ) +
        shaded(
          fill(
            "M232 40H368L362 200C372 224 430 226 466 262 480 310 470 370 456 396H140C122 360 128 300 150 268 190 232 236 226 240 200Z",
            "#2a160e",
          ),
          spray(320, 330, 160, 80, "#c8702c", 0.85),
        ) +
        limbs(
          [
            [
              [262, 6, 11],
              [258, 390, 12],
            ].map(([x, y, w]) => [x - 6, y, w]),
            [
              [304, 6, 11],
              [298, 236, 12],
            ],
          ],
          "#e0b468",
        ) +
        [24, 54, 84, 114, 144, 174, 204, 234]
          .map((y) =>
            limb(
              [
                [250, y, 9],
                [306, y, 9],
              ],
              "#e0b468",
            ),
          )
          .join("") +
        digger.paint +
        limb(
          [
            [350, 306, 10],
            [374, 270, 11],
            [396, 232, 10],
          ],
          "#e8c890",
        ) +
        limb(
          [
            [370, 216, 6],
            [398, 232, 15],
            [436, 262, 5],
          ],
          CREAM,
        ) +
        limb(
          [
            [344, -10, 6],
            [344, 128, 6],
          ],
          CREAM,
        ) +
        fill("M318 130H368C368 160 358 170 343 170S318 160 318 130Z", "#c8862c") +
        nodule(334, 126, 0.5, 0) +
        nodule(352, 126, 0.5, 30) +
        nodule(70, 296, 1.1, 0) +
        nodule(104, 372, 0.9, 12) +
        nodule(30, 366, 0.8, -8) +
        nodule(520, 290, 1.1, 8) +
        nodule(570, 350, 0.9, 0) +
        nodule(508, 372, 0.9, -12) +
        nodule(178, 368, 0.9, 6) +
        nodule(430, 366, 1, -6) +
        nodule(72, 176, 0.8, 0) +
        nodule(160, 190, 0.7, 10) +
        nodule(450, 180, 0.8, 0) +
        nodule(548, 186, 0.7, -10) +
        fill("M100 44C120 14 170 10 200 46Z", "#a8a090"),
    ) +
    fineLines(
      digger.lines +
        stroke("M10 134H200M400 136H590M20 236H140M480 232H584", 4, "#a89880") +
        strokes(tufts(5, 26, 6, 40, 210, 6, 1, -15), 4, "#5a3414") +
        strokes(tufts(9, 26, 380, 40, 210, 6, 1, -15), 4, "#5a3414") +
        stroke("M322 142H364M326 154H360", 3.4, "#6a3410"),
    )
  );
};

const miner = () => {
  const lying = person({
    size: 1,
    skin: "#f0d8a8",
    light: "#fffaf0",
    shade: "#a45a2c",
    pelt: "#c2401c",
    mark: "#8c2a17",
    hair: "short",
    look: 1,
    hip: [178, 308],
    chest: [266, 276],
    head: [322, 232],
    arms: [
      [
        [318, 312],
        [364, 288],
      ],
      [
        [338, 280],
        [380, 246],
      ],
    ],
    legs: [
      [
        [106, 296],
        [44, 330],
        [24, 316],
      ],
      [
        [126, 338],
        [58, 350],
        [30, 346],
      ],
    ],
  });
  const lump = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      shaded(
        fill("M-24 12-18-14 6-20 26-4 20 16Z", "#d8862c"),
        spray(-4, -10, 18, 12, "#fbe4a4", 0.9),
      ),
    );
  return (
    spray(300, 60, 320, 70, "#c8703c", 0.5) +
    pigment(
      fill(
        "M-10 168C80 146 180 160 280 146 380 140 460 150 510 190 530 240 520 310 490 372 340 384 140 378-10 380Z",
        COAL,
      ) +
        spray(110, 230, 190, 100, "#f0a040", 0.95) +
        spray(400, 260, 130, 110, "#c8602c", 0.6) +
        limbs(
          [
            [
              [214, 150, 19],
              [218, 260, 17],
              [212, 372, 20],
            ],
            [
              [160, 156, 20],
              [270, 152, 20],
            ],
          ],
          "#7a3a1c",
        ) +
        lying.paint +
        limb(
          [
            [362, 306, 13],
            [390, 236, 14],
            [410, 176, 13],
          ],
          "#e0a040",
        ) +
        limb(
          [
            [370, 178, 8],
            [412, 178, 22],
            [462, 204, 17],
            [494, 240, 6],
          ],
          CREAM,
        ) +
        oval(84, 236, 27, 11, "#d8a860") +
        flame(84, 232, 0.44, "#c2401c", "#e8a030", "#fff4d0") +
        lump(446, 352, 1) +
        lump(482, 336, 0.8) +
        lump(410, 362, 0.7) +
        [
          [546, 214, 0.9],
          [566, 290, 1.1],
          [540, 350, 0.7],
          [552, 140, 0.7],
          [380, 108, 0.7],
          [120, 112, 0.6],
        ]
          .map(([x, y, size]) => lump(x, y, size))
          .join(""),
    ) +
    fineLines(
      lying.lines +
        stroke("M506 226 526 210M508 246 532 246M500 262 518 280", 6, "#fbe4a4") +
        stroke(
          "M20 60C120 40 200 70 300 50S500 60 580 44M10 100C80 90 140 104 200 96M430 92C480 84 530 96 590 86",
          5,
          "#2a0f08",
        ) +
        dots(
          [
            [476, 286],
            [462, 306],
            [484, 304],
          ],
          5,
          "#fbe4a4",
        ),
    )
  );
};

const flakeBurst = () => {
  const flake = (x, y, size, turn) =>
    placed(
      x,
      y,
      size,
      turn,
      patch(
        "M0 16C22-12 66-26 134-4 104 22 44 36 0 16Z",
        COAL,
        spray(70, -16, 70, 20, "#c8b8a0", 0.95),
      ),
    );
  const flying = [
    [326, 186, 1, -62],
    [352, 208, 1.2, -36],
    [372, 240, 1.3, -12],
    [366, 282, 1.2, 12],
    [338, 316, 1.05, 34],
    [456, 96, 0.72, -48],
    [508, 330, 0.6, 26],
  ];
  const knapper = fist({
    at: [132, 92],
    size: 0.92,
    turn: 34,
    skin: HIDE,
    light: RUST,
    shade: SOOT,
    mark: CREAM,
    elbow: [-230, 20],
  });
  return (
    spray(300, 220, 320, 190, "#f8e4a8", 0.6) +
    hand(52, 338, 0.58, -10, BLOOD) +
    farHerd([
      ["bison", 520, 44, 0.5, -1],
      ["bison", 440, 40, 0.38, -1],
    ]) +
    pigment(
      patch(
        "M150 402C170 378 260 366 330 372S470 384 486 402V420H150Z",
        HIDE,
        spray(310, 372, 170, 20, CLAY, 0.7),
      ) +
        patch(
          "M176 220C210 176 288 168 324 206 356 244 350 306 318 344 282 384 214 380 184 340 154 304 152 256 176 220Z",
          SOOT,
          spray(230, 210, 90, 50, "#a89a88", 0.85) + spray(290, 360, 90, 60, COAL, 0.95),
        ) +
        flying.map((where) => flake(...where)).join("") +
        shaded(
          oval(174, 148, 60, 46, "#a89a88"),
          spray(160, 124, 50, 30, CHALK, 0.8) + spray(190, 190, 60, 26, SOOT, 0.8),
        ) +
        knapper.paint,
    ) +
    fineLines(
      knapper.lines +
        stroke(
          "M212 212C226 262 222 310 206 352M256 194C268 250 268 320 252 372M300 206C304 254 304 310 290 356",
          5,
          BONE,
        ) +
        stroke("M212 212 256 194 300 206", 4, BONE) +
        stroke("M262 158 288 128M286 172 320 148M240 150 246 116", 7, RED_OCHRE) +
        strokes(tufts(6, 16, 360, 350, 190, 40, 9, 5), 5, COAL) +
        dots(tufts(9, 20, 330, 110, 230, 230, 0, 0), 3.4, SOOT),
    )
  );
};

export const TECHS = {
  "Flint Mine": { seed: 139, draw: chalkShaft },
  Mining: { seed: 140, draw: miner },
  Flakes: { seed: 141, draw: flakeBurst },
};
