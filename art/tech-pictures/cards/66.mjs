import { stagAt } from "../background.mjs";
import { face, person } from "../figures.mjs";
import { fur } from "../fur.mjs";
import {
  dots,
  faded,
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
import { bandsOn, bulk, farHerd, patch, ripples, softly } from "../patches.mjs";
import { limb, limbs, placed, within } from "../shapes.mjs";
import { fish } from "../small_parts.mjs";

const mudOnTheSkin = () => {
  const hunter = face({
    at: [206, 118],
    size: 2.25,
    look: 1,
    skin: RUST,
    light: STRAW,
    hair: "bun",
    mark: SOOT,
  });
  const body = [
    [
      [190, 196, 84],
      [176, 250, 150],
      [170, 330, 210],
      [170, 430, 220],
    ],
  ];
  const arm = [
    [
      [330, 430, 70],
      [372, 318, 56],
      [296, 220, 42],
    ],
    [
      [284, 220, 24],
      [246, 200, 21],
      [212, 194, 17],
    ],
    [
      [284, 202, 24],
      [242, 174, 21],
      [208, 164, 17],
    ],
    [
      [292, 190, 24],
      [256, 150, 21],
      [226, 134, 17],
    ],
    [
      [312, 208, 24],
      [330, 170, 20],
      [322, 142, 15],
    ],
  ];
  const streaks = [
    [
      [226, 162, 15],
      [190, 152, 19],
      [152, 160, 9],
    ],
    [
      [222, 186, 15],
      [186, 178, 19],
      [150, 190, 9],
    ],
    [
      [250, 138, 13],
      [216, 128, 16],
      [184, 134, 8],
    ],
  ];
  return (
    spray(280, 200, 320, 210, "#f8e4a8", 0.6) +
    hand(48, 60, 0.58, -10, BLOOD) +
    faded(stagAt(486, 236, 0.72, HIDE), 0.85) +
    pigment(
      bulk(body, RUST, { light: OCHRE, shade: SOOT }) +
        limbs(
          [
            [
              [96, 290, 24],
              [170, 262, 36],
              [262, 282, 20],
            ],
            [
              [84, 340, 22],
              [170, 320, 38],
              [280, 346, 18],
            ],
            [
              [90, 396, 22],
              [180, 380, 34],
              [276, 408, 18],
            ],
          ],
          SOOT,
        ) +
        hunter.paint +
        limbs(streaks, SOOT) +
        bulk(arm, BLOOD, { light: HIDE, shade: SOOT }) +
        limbs(
          [
            [
              [352, 380, 20],
              [362, 332, 34],
              [346, 296, 18],
            ],
          ],
          COAL,
        ) +
        patch(
          "M420 350H578C574 388 546 408 500 408S424 388 420 350Z",
          RED_OCHRE,
          spray(460, 370, 50, 40, RUST, 0.9),
        ) +
        shaded(oval(499, 350, 80, 17, SOOT), spray(480, 344, 40, 9, HIDE, 0.9)),
    ) +
    fineLines(
      hunter.lines +
        stroke(
          "M350 60C390 44 410 76 450 60S510 76 578 54M380 98C410 86 430 110 460 98M340 24C380 10 400 40 440 24",
          7,
          EARTH,
        ) +
        dots(
          [
            [300, 250],
            [312, 276],
            [236, 306],
            [130, 232],
            [220, 236],
            [400, 372],
            [404, 396],
          ],
          6,
          SOOT,
        ) +
        strokes(
          [
            [448, 376, 0, 16],
            [474, 382, 0, 16],
            [500, 384, 0, 16],
            [526, 382, 0, 16],
            [552, 376, 0, 16],
          ],
          6,
          CREAM,
        ),
    )
  );
};

const waterOverHair = () => {
  const bather = person({
    size: 1.24,
    skin: RUST,
    light: STRAW,
    pelt: CREAM,
    look: 1,
    hair: "short",
    turn: 58,
    mark: CHALK,
    hip: [170, 268],
    chest: [262, 198],
    head: [344, 196],
    arms: [
      [
        [338, 110],
        [420, 42],
      ],
      [
        [366, 136],
        [442, 76],
      ],
    ],
    legs: [
      [
        [258, 316],
        [226, 382],
        [262, 392],
      ],
      [
        [222, 350],
        [110, 378],
        [78, 386],
      ],
    ],
  });
  const hair = [
    [
      [336, 160, 44],
      [392, 176, 60],
      [414, 250, 62],
      [414, 344, 50],
    ],
  ];
  return (
    spray(320, 210, 290, 210, "#c89058", 0.85) +
    hand(48, 58, 0.58, -10, OCHRE) +
    farHerd(
      [
        ["stag", 130, 70, 0.26],
        ["stag", 192, 84, 0.2],
      ],
      CLAY,
      0.55,
    ) +
    pigment(
      bather.paint +
        limbs(hair, COAL) +
        limbs(
          [
            [
              [466, 62, 26],
              [440, 108, 30],
              [408, 150, 30],
              [440, 210, 14],
              [446, 330, 12],
            ],
            [
              [420, 150, 18],
              [388, 190, 12],
              [386, 336, 11],
            ],
            [
              [412, 160, 14],
              [416, 250, 10],
              [416, 340, 10],
            ],
          ],
          CHALK,
        ) +
        placed(
          486,
          44,
          1,
          28,
          patch(
            "M-66-30C-60-54 60-54 66-30 72 14 40 44 0 44S-72 14-66-30Z",
            OCHRE,
            spray(-30, -10, 40, 40, STRAW, 0.9) + spray(40, 20, 50, 50, EARTH, 0.9),
          ),
        ) +
        patch(
          "M320 336H510C506 382 476 404 415 404S324 382 320 336Z",
          BLOOD,
          spray(364, 360, 50, 40, RUST, 0.9),
        ) +
        oval(415, 336, 96, 16, BONE),
    ) +
    fineLines(
      within(`<path d="M0 0H600V408H0ZM284 206H372V252H284Z" fill-rule="evenodd"/>`, bather.lines) +
        face({ at: [344, 196], size: 1.24, turn: 58, skin: RUST, light: STRAW, mark: CHALK })
          .lines +
        stroke("M348 170C378 186 372 250 370 326M430 214C436 250 432 290 434 326", 4, CLAY) +
        placed(486, 44, 1, 28, stroke("M-60 0-40-14-20 0 0-14 20 0 40-14 60 0", 6, SOOT)) +
        stroke("M346 368 366 354 386 368 406 354 426 368 446 354 466 368 486 354", 6, CREAM) +
        strokes(
          [
            [500, 150, 4, 16],
            [530, 190, 4, 16],
            [498, 236, 4, 16],
            [540, 270, 4, 16],
            [514, 304, 4, 14],
            [326, 254, -3, 14],
            [318, 302, -3, 14],
            [560, 130, 4, 14],
          ],
          7,
          CHALK,
        ),
    )
  );
};

const flatSwimmer = () => {
  const SKIN = "#1f120c";
  const back = [
    [
      [246, 214, 50],
      [160, 246, 38],
      [92, 272, 22],
      [50, 290, 13],
    ],
    [
      [366, 214, 32],
      [348, 278, 25],
      [296, 314, 17],
    ],
  ];
  const front = [
    [
      [240, 212, 56],
      [310, 200, 58],
      [376, 192, 58],
    ],
    [
      [376, 188, 34],
      [404, 176, 32],
    ],
    [
      [240, 206, 52],
      [152, 204, 38],
      [72, 186, 21],
      [28, 176, 12],
    ],
    [
      [386, 186, 34],
      [472, 176, 27],
      [548, 196, 18],
      [574, 204, 9],
    ],
  ];
  const head = face({
    at: [432, 146],
    size: 1.12,
    turn: 8,
    skin: "#2a150d",
    light: "#a4522c",
    hair: "bun",
  });
  const cloth = limb(
    [
      [204, 208, 62],
      [276, 206, 66],
    ],
    OCHRE,
  );
  return (
    spray(300, 120, 330, 120, "#f0c48a", 0.75) +
    farHerd([
      ["bison", 70, 62, 0.62],
      ["bison", 148, 74, 0.46],
      ["stag", 540, 70, 0.24, -1],
    ]) +
    hand(300, 64, 0.5, 8, BLOOD) +
    pigment(
      patch(
        "M0 214C60 198 110 220 170 212S290 200 350 214 470 226 600 206L600 408 0 408Z",
        "#6a2c16",
        spray(300, 212, 340, 40, "#d89a62", 0.95) + spray(300, 408, 340, 110, "#2a120a", 0.9),
      ) +
        ripples(
          [
            [-20, 236, 6, 12],
            [390, 236, 8, 12],
            [372, 262, 9, 12],
          ],
          7.5,
          CREAM,
        ) +
        bulk(back, "#4a2010", { light: "#8a4526" }) +
        softly(front, "#d89a62") +
        bulk(front, SKIN, { light: "#7a3a20", shade: COAL }) +
        cloth +
        head.paint +
        ripples([[96, 240, 7, 12]], 7.5, CREAM) +
        ripples(
          [
            [-20, 312, 9, 11],
            [330, 312, 10, 11],
            [-10, 340, 21, 11],
          ],
          6.5,
          BONE,
        ) +
        fish(110, 372, 0.72, -6, OCHRE, SOOT) +
        fish(236, 384, 0.6, 5, CREAM, BLOOD) +
        fish(372, 374, 0.78, -4, RUST, CREAM) +
        fish(510, 370, 0.66, 8, OCHRE, SOOT),
    ) +
    fineLines(
      head.lines +
        within(cloth, fur(5, 40, 160, 170, 140, 74, -11, 2, 2.4, [SOOT, HIDE])) +
        bandsOn(
          [
            [318, 199, 1.7, 21],
            [332, 198, 1.7, 21],
            [346, 196, 1.7, 21],
            [456, 177, 1.5, 11],
            [470, 176, 1.5, 11],
            [130, 199, 1.8, 14],
            [116, 196, 1.8, 13],
            [340, 286, 0.5, 9],
            [332, 294, 0.6, 9],
          ],
          4.4,
        ) +
        dots(
          [
            [396, 162],
            [402, 172],
            [404, 183],
            [400, 194],
          ],
          4,
          CREAM,
        ) +
        dots(
          [
            [578, 172],
            [588, 184],
            [562, 162],
            [586, 212],
            [20, 150],
            [36, 158],
            [12, 196],
            [496, 158],
            [484, 214],
            [500, 220],
          ],
          3.8,
          CHALK,
        ) +
        dots(
          Array.from({ length: 11 }, (unused, k) => [218 + k * 15, 24 + (k % 2) * 11]),
          3.2,
          BLOOD,
        ),
    )
  );
};

export const TECHS = {
  "Hiding Scent": { seed: 193, draw: mudOnTheSkin },
  Washing: { seed: 194, draw: waterOverHair },
  Swimming: { seed: 195, draw: flatSwimmer },
};
