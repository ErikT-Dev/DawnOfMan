import { ground } from "../background.mjs";
import { person } from "../figures.mjs";
import { stone } from "../fire_and_stones.mjs";
import { dots, fill, fineLines, hand, oval, pigment, spray, stroke } from "../paint.mjs";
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
  SOOT,
  STRAW,
} from "../palette.mjs";
import { farHerd, fist, grass, patch } from "../patches.mjs";
import { limb, limbs, placed } from "../shapes.mjs";

const whirlingSling = () => {
  const slinger = person({
    size: 0.94,
    skin: "#1c100c",
    light: "#8a4a28",
    pelt: "#e8b860",
    hair: "long",
    look: 1,
    hip: [290, 280],
    chest: [286, 200],
    head: [294, 142],
    arms: [
      [
        [232, 196],
        [196, 238],
      ],
      [
        [330, 158],
        [330, 98],
      ],
    ],
    legs: [
      [
        [240, 326],
        [206, 380],
        [232, 390],
      ],
      [
        [338, 320],
        [350, 380],
        [382, 390],
      ],
    ],
  });
  return (
    spray(310, 170, 280, 190, "#e8b880", 0.8) +
    hand(552, 60, 0.56, 10, BLOOD) +
    farHerd([
      ["stag", 70, 250, 0.26],
      ["stag", 122, 266, 0.2],
    ]) +
    pigment(
      ground(398, "#4a1c10") +
        `<ellipse cx="322" cy="92" rx="236" ry="72" fill="none" stroke="#f8ecd0" stroke-width="11" stroke-dasharray="46 24" stroke-linecap="round"/>` +
        slinger.paint +
        limb(
          [
            [330, 92, 9],
            [240, 60, 8],
            [128, 58, 9],
          ],
          "#7a2414",
        ) +
        limb(
          [
            [330, 92, 8],
            [240, 78, 7],
            [128, 76, 8],
          ],
          "#7a2414",
        ) +
        fill("M146 40C110 32 84 46 80 68 88 94 116 98 146 92Z", "#7a2414") +
        oval(108, 64, 25, 23, CHALK) +
        [
          [470, 374, 22],
          [512, 376, 20],
          [492, 344, 20],
          [550, 380, 16],
        ]
          .map(([x, y, r]) => stone(x, y, r, r * 0.86, "#5a2f1a", "#d8c49c"))
          .join("") +
        fill("M196 246 172 252C164 284 172 312 192 316 214 312 220 284 214 256Z", "#a4341a"),
    ) +
    fineLines(
      slinger.lines +
        stroke("M500 230C530 236 552 244 574 256M486 250C510 256 528 262 546 272", 5, "#8c2a17") +
        dots([[588, 266]], 11, COAL) +
        stroke("M178 268H208M176 284H210", 4, CREAM) +
        dots(
          [
            [40, 330],
            [62, 344],
            [84, 330],
            [106, 344],
          ],
          5,
          "#8c2a17",
        ),
    )
  );
};

const leafDagger = () =>
  spray(250, 200, 300, 200, "#b8864e", 0.55) +
  hand(52, 60, 0.56, -10, OCHRE) +
  farHerd(
    [
      ["bison", 78, 330, 0.5],
      ["bison", 60, 260, 0.38],
    ],
    CLAY,
    0.5,
  ) +
  pigment(
    grass(5, 404, SOOT) +
      placed(
        250,
        214,
        1.06,
        24,
        limb(
          [
            [0, 72, 44],
            [0, 120, 40],
            [0, 172, 50],
          ],
          RED_OCHRE,
        ) +
          patch(
            "M0-206C46-150 66-70 54 0 48 40 34 66 24 84H-24C-34 66-48 40-54 0-66-70-46-150 0-206Z",
            "#a89a88",
            spray(-34, -40, 34, 170, CHALK, 0.98) + spray(44, 0, 34, 150, SOOT, 0.75),
          ) +
          limbs(
            [84, 104, 124, 144].map((y) => [
              [-25, y + 5, 13],
              [0, y, 13],
              [25, y - 5, 13],
            ]),
            STRAW,
          ),
      ) +
      placed(
        462,
        206,
        1,
        -14,
        patch(
          "M-56-124C-20-136 22-136 58-124 62-40 40 60 2 158-38 60-62-40-56-124Z",
          HIDE,
          spray(-20, -60, 50, 110, CLAY, 0.9) + spray(30, 80, 40, 90, COAL, 0.7),
        ) +
          patch(
            "M-62-134C-20-148 24-148 64-134L62-100C22-112-20-112-60-100Z",
            BONE,
            spray(0, -140, 60, 16, CHALK, 0.9),
          ) +
          limbs(
            [
              [
                [-44, 60, 6],
                [-52, 96, 9],
                [-46, 132, 5],
              ],
              [
                [40, 64, 6],
                [50, 100, 9],
                [44, 136, 5],
              ],
            ],
            STRAW,
          ),
      ),
  ) +
  fineLines(
    placed(
      250,
      214,
      1.06,
      24,
      stroke("M0-180C6-120 4-40 0 70", 4, SOOT) +
        stroke(
          "M-8-130-28-116M-8-90-40-74M-8-50-46-34M-8-10-46 6M-8 28-38 42M8-126 28-112M8-86 40-70M8-46 46-30M8-6 46 10M8 32 38 46",
          4,
          EARTH,
        ),
    ) +
      placed(
        462,
        206,
        1,
        -14,
        stroke("M-26-66 0-40 28-66M-24-30 0-4 26-30M-20 6 0 32 22 6", 8, COAL) +
          stroke("M-46-88C-44-20-26 50-2 122M50-88C48-20 32 50 8 122", 4, CREAM),
      ) +
      stroke("M404 74C410 30 470 20 482 58", 6, STRAW) +
      dots(
        [
          [330, 372],
          [354, 380],
          [378, 374],
          [402, 382],
        ],
        5,
        OCHRE,
      ),
  );

const fiveBlades = () => {
  const blade = (x, y, tall, turn) =>
    placed(
      x,
      y,
      1,
      turn,
      patch(
        `M-20 ${-tall}C-6 ${-tall - 14} 10 ${-tall - 12} 20 ${-tall + 4} 26 ${-tall * 0.3} 26 ${tall * 0.4} 4 ${tall} -20 ${tall * 0.5} -28 ${-tall * 0.4} -20 ${-tall}Z`,
        CREAM,
        spray(24, 0, 24, tall * 1.2, "#7a6858", 0.95) +
          spray(-12, -tall * 0.4, 14, tall, CHALK, 0.9),
      ),
    );
  const places = [
    [62, 210, 134, 2],
    [138, 200, 158, -1],
    [214, 210, 142, 2],
    [290, 198, 164, -2],
    [366, 212, 136, 1],
  ];
  const presser = fist({
    at: [560, 66],
    size: 0.62,
    turn: -30,
    flip: -1,
    skin: COAL,
    light: EARTH,
    shade: COAL,
  });
  return (
    spray(240, 200, 330, 190, "#c2662f", 0.55) +
    hand(560, 330, 0.58, 10, STRAW) +
    farHerd(
      [
        ["stag", 430, 60, 0.22],
        ["stag", 384, 48, 0.16],
      ],
      CLAY,
      0.6,
    ) +
    pigment(
      ground(396, SOOT) +
        places.map((where) => blade(...where)).join("") +
        patch(
          "M424 184C452 164 520 162 556 182 554 262 536 330 512 372 496 382 478 382 466 372 440 324 424 262 424 184Z",
          COAL,
          spray(450, 250, 40, 110, "#8a7a68", 0.9),
        ) +
        patch(
          "M424 184C452 160 524 160 556 182 526 204 452 206 424 184Z",
          "#a89a88",
          spray(470, 176, 50, 14, CHALK, 0.8),
        ) +
        limb(
          [
            [560, 40, 24],
            [536, 118, 17],
            [518, 172, 7],
          ],
          BONE,
        ) +
        presser.paint,
    ) +
    fineLines(
      presser.lines +
        places
          .map(([x, y, tall, turn]) =>
            placed(
              x,
              y,
              1,
              turn,
              stroke(
                `M4 ${-tall + 8}C10 ${-tall * 0.3} 8 ${tall * 0.3} 4 ${tall - 20}`,
                3.6,
                "#8a7058",
              ),
            ),
          )
          .join("") +
        stroke(
          "M452 206C454 260 466 320 480 366M486 210C486 270 490 320 494 370M522 206C522 260 514 320 506 362",
          5,
          BONE,
        ) +
        stroke("M478 144 462 122M500 138 494 112M454 156 432 144", 6, STRAW) +
        dots(
          places.map(([x]) => [x, 384]),
          6,
          STRAW,
        ),
    )
  );
};

export const TECHS = {
  Sling: { seed: 145, draw: whirlingSling },
  "Stone Knife": { seed: 146, draw: leafDagger },
  "Stone Blade": { seed: 147, draw: fiveBlades },
};
