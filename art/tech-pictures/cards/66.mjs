import { stagAt } from "../background.mjs";
import { face, person } from "../figures.mjs";
import { fur } from "../fur.mjs";
import { stroke, fill, spray, oval, hand, dots, pigment, shaded, fineLines } from "../paint.mjs";
import { COAL, SOOT, HIDE, BLOOD, RUST, OCHRE, BONE, CREAM, CHALK } from "../palette.mjs";
import { patch, bulk, softly, ripples, farHerd, bandsOn } from "../patches.mjs";
import { shape, limb, limbs, within, placed, around } from "../shapes.mjs";
import { rimmed, fish } from "../small_parts.mjs";

const mudOnTheSkin = () => {
  const hunter = face({
    at: [196, 112],
    size: 2,
    look: 1,
    skin: "#c2602c",
    light: "#f0a468",
    hair: "bun",
    mark: "#3a1a10",
  });
  const mud = (list) =>
    list
      .map(([x, y, rx, ry, turn]) =>
        placed(
          x,
          y,
          1,
          turn,
          fill(
            shape(
              around(9, 0, 0, rx, ry).map(([px, py], k) => [
                px * (k % 2 ? 1.12 : 0.86),
                py * (k % 2 ? 0.86 : 1.12),
              ]),
            ),
            "#3a1a10",
          ),
        ),
      )
      .join("");
  const smearing = (points, fingers) =>
    rimmed(points, "#c2602c", "#2a0f08", 9) +
    fingers.map((finger) => rimmed(finger, "#c2602c", "#2a0f08", 7)).join("");
  return (
    spray(280, 200, 310, 210, "#fbecc0", 0.7) +
    pigment(
      stagAt(488, 262, 0.62, "#8c3a1c") +
        shaded(
          fill(
            shape([
              [34, 420],
              [48, 292],
              [92, 214],
              [160, 184],
              [236, 206],
              [286, 280],
              [304, 420],
            ]),
            "#c2602c",
            `stroke="#2a0f08" stroke-width="7"`,
          ),
          spray(210, 260, 70, 80, "#f0a468", 0.7),
        ) +
        limb(
          [
            [176, 150, 74],
            [172, 214, 92],
          ],
          "#c2602c",
        ) +
        hunter.paint +
        limbs(
          [
            [
              [176, 88, 15],
              [206, 80, 17],
              [240, 86, 11],
            ],
            [
              [176, 104, 9],
              [178, 136, 24],
              [186, 166, 15],
            ],
            [
              [196, 112, 8],
              [200, 142, 22],
              [206, 172, 12],
            ],
            [
              [122, 222, 14],
              [180, 226, 26],
              [244, 238, 13],
            ],
            [
              [96, 286, 13],
              [110, 330, 20],
              [106, 380, 12],
            ],
          ],
          "#3a1a10",
        ) +
        mud([
          [214, 268, 46, 24, -14],
          [150, 246, 30, 18, 20],
          [160, 340, 40, 22, 8],
          [252, 340, 28, 20, -10],
        ]) +
        smearing(
          [
            [84, 262, 58],
            [92, 366, 52],
            [168, 318, 44],
          ],
          [
            [
              [178, 300, 17],
              [222, 282, 14],
            ],
            [
              [184, 314, 17],
              [232, 302, 14],
            ],
            [
              [182, 330, 17],
              [226, 322, 14],
            ],
          ],
        ) +
        smearing(
          [
            [292, 420, 60],
            [348, 316, 48],
            [282, 206, 40],
          ],
          [
            [
              [276, 196, 17],
              [240, 168, 14],
            ],
            [
              [288, 188, 17],
              [276, 150, 14],
            ],
            [
              [272, 210, 16],
              [240, 182, 13],
            ],
          ],
        ) +
        shaded(
          fill(
            "M392 372H512C510 396 490 408 452 408S394 396 392 372Z",
            "#8c3a1c",
            `stroke="#2a0f08" stroke-width="5"`,
          ),
          "",
        ) +
        oval(452, 372, 58, 12, "#3a1a10"),
    ) +
    fineLines(
      hunter.lines +
        stroke(
          "M360 60C400 44 420 76 460 60S520 76 580 56M390 100C420 88 440 112 470 100M340 24C380 10 400 40 440 24",
          7,
          "#a4562c",
        ) +
        dots(
          [
            [300, 236],
            [310, 262],
            [240, 384],
            [120, 396],
          ],
          6,
          "#3a1a10",
        ),
    )
  );
};

const waterOverHair = () => {
  const bather = person({
    size: 1.16,
    skin: "#b8562a",
    light: "#f8b078",
    pelt: "#e8c890",
    look: 1,
    hair: "short",
    turn: 18,
    mark: "#f8f0dc",
    hip: [236, 300],
    chest: [262, 214],
    head: [314, 158],
    arms: [
      [
        [356, 160],
        [350, 72],
      ],
      [
        [320, 118],
        [296, 62],
      ],
    ],
    legs: [
      [
        [322, 318],
        [300, 376],
        [330, 386],
      ],
      [
        [310, 344],
        [220, 372],
        [190, 380],
      ],
    ],
  });
  const hair = [
    [318, 134, 40],
    [270, 124, 52],
    [216, 176, 60],
    [178, 262, 54],
    [160, 350, 22],
  ];
  return (
    spray(280, 200, 300, 210, "#c8783c", 0.75) +
    pigment(
      bather.paint +
        limbs([hair.map(([x, y, w]) => [x, y, w + 8])], "#e0905c") +
        limb(hair, "#120a08") +
        limbs(
          [
            [
              [306, 84, 22],
              [280, 110, 30],
              [226, 150, 26],
              [176, 220, 22],
              [142, 300, 20],
              [130, 390, 26],
            ],
            [
              [318, 90, 14],
              [330, 120, 12],
              [376, 150, 10],
              [392, 210, 5],
            ],
          ],
          "#7ac0c0",
        ) +
        shaded(
          fill(
            "M270 20C300 60 350 88 396 84 418 60 412 26 390 6Z",
            "#e8b050",
            `stroke="#17100c" stroke-width="7"`,
          ),
          spray(370, 70, 50, 30, "#8c4a1c", 0.8),
        ) +
        fill(
          "M262 24C290 8 350-6 392 2 376 24 300 48 262 24Z",
          "#7ac0c0",
          `stroke="#17100c" stroke-width="5"`,
        ) +
        shaded(
          fill(
            "M432 318H580C578 372 550 398 506 398S434 372 432 318Z",
            "#8a8078",
            `stroke="#17100c" stroke-width="7"`,
          ),
          spray(470, 350, 40, 40, "#d8d0c4", 0.8),
        ) +
        oval(506, 318, 74, 17, "#7ac0c0", `stroke="#17100c" stroke-width="6"`),
    ) +
    fineLines(
      bather.lines +
        stroke(
          "M284 116C230 146 188 214 158 300M262 140C222 180 196 240 176 330M300 100C250 126 210 166 184 214",
          5,
          "#f0faf4",
        ) +
        [
          [96, 220],
          [70, 280],
          [110, 330],
          [60, 360],
          [420, 140],
          [440, 200],
          [412, 250],
          [92, 150],
        ]
          .map(([x, y]) =>
            fill(
              `M${x} ${y - 18}C${x + 16} ${y + 10} ${x - 16} ${y + 10} ${x} ${y - 18}Z`,
              "#a8dcd8",
            ),
          )
          .join(""),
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
