import { stroke, fill, spray, oval, pigment, COAL, CREAM, strokes, fineLines } from "../paint.mjs";
import { placed, around } from "../shapes.mjs";
import { rimmedLimbs, inked, posed, STANDING } from "../small_parts.mjs";
import { bar, box, puffs } from "../workshop_parts.mjs";
import { townsman } from "../trade_parts.mjs";
import { fighter } from "../realm_parts.mjs";

const lionWrestler = () => {
  const fur = "#e8a838";
  const hero = fighter(196, 398, 1.62, 1, {
    tunic: "#2c6ab0",
    trim: "#f8d860",
    skin: "#a8542a",
    arms: [
      [
        [52, -150],
        [92, -152],
      ],
      [
        [52, -104],
        [92, -104],
      ],
    ],
  });
  return (
    spray(300, 200, 330, 220, "#fff0c0", 0.95) +
    pigment(
      inked(
        "M150 160C90 200 60 290 26 350L62 344 74 376 104 348 126 378C160 320 176 240 176 170Z",
        "#c8281a",
        spray(110, 280, 50, 80, "#ff8a60", 0.8),
        10,
      ) +
        rimmedLimbs(
          [
            [
              [480, 330, 22],
              [540, 350, 17],
              [566, 290, 15],
            ],
            [
              [400, 160, 74],
              [436, 230, 84],
              [446, 310, 80],
            ],
            [
              [464, 320, 58],
              [480, 366, 34],
              [440, 394, 26],
            ],
            [
              [424, 318, 52],
              [396, 350, 32],
              [406, 392, 24],
              [376, 396, 22],
            ],
          ],
          fur,
          COAL,
          13,
        ) +
        oval(566, 282, 19, 21, COAL) +
        oval(566, 282, 14, 16, "#8a3a14") +
        spray(410, 250, 44, 80, "#ffe8a0", 0.9) +
        puffs(
          [...around(12, 398, 108, 56, 58), [398, 108]].map(([x, y]) => [x, y, 25]),
          "#9a4418",
        ) +
        oval(382, 104, 46, 46, COAL) +
        oval(382, 104, 40, 40, fur) +
        inked(
          "M352 100C322 100 318 118 326 126L352 124C338 136 330 144 338 154 360 158 384 146 390 126Z",
          fur,
          "",
          8,
        ) +
        fill("M330 126 370 124 344 146Z", "#7a1410") +
        oval(326, 108, 9, 8, COAL) +
        oval(408, 66, 15, 15, COAL) +
        oval(408, 67, 9, 9, fur),
    ) +
    fineLines(
      strokes(
        [
          [336, 126, 3, 9],
          [350, 125, 2, 8],
          [346, 145, -1, -8],
        ],
        5,
        CREAM,
      ) +
        oval(366, 92, 8, 7, "#fff8d0") +
        oval(364, 92, 4, 5, COAL) +
        stroke("M352 80 374 82", 5, COAL),
    ) +
    pigment(
      hero.paint +
        rimmedLimbs(
          [
            [
              [404, 186, 34],
              [340, 170, 27],
              [272, 176, 23],
              [262, 190, 18],
            ],
            [
              [424, 220, 34],
              [360, 262, 27],
              [282, 256, 23],
              [270, 270, 18],
            ],
          ],
          fur,
          COAL,
          11,
        ),
    ) +
    fineLines(
      hero.lines +
        strokes(
          [
            [258, 184, -8, 10],
            [264, 196, -8, 10],
            [274, 198, -5, 11],
            [264, 266, -8, 10],
            [272, 276, -7, 10],
          ],
          5,
          CREAM,
        ),
    )
  );
};

const storyScroll = () => {
  const roll = (x) =>
    box(x - 27, 66, 54, 270, "#d8a860", spray(x - 10, 200, 16, 140, "#fff0c0", 1), 11) +
    bar(x, 40, x, 60, 20, "#a82c1c") +
    bar(x, 342, x, 364, 20, "#a82c1c");
  const waves = (y) => stroke(`M176 ${y}${"q12 -10 24 0t24 0".repeat(5)}`, 7, "#2c7ab0");
  return (
    spray(300, 220, 330, 200, "#5a2c10", 0.8) +
    pigment(
      box(72, 88, 456, 226, "#fbf0d4", spray(300, 200, 200, 90, "#ffffff", 0.8), 11) +
        roll(66) +
        roll(534) +
        inked("M176 190H270L252 222H196Z", "#a8541c", "", 7) +
        bar(222, 186, 222, 116, 6, "#6a3414", 5) +
        inked("M228 120C262 128 264 164 228 176Z", "#d8281c", "", 6) +
        waves(236) +
        waves(256) +
        rimmedLimbs(
          [
            [
              [310, 250, 26],
              [320, 206, 26],
              [350, 208, 25],
              [346, 160, 23],
              [330, 130, 25],
              [302, 142, 19],
            ],
            [
              [372, 254, 20],
              [382, 222, 20],
              [402, 236, 16],
              [404, 256, 10],
            ],
          ],
          "#4c9a4c",
        ) +
        fill("M296 138 318 142 294 152Z", "#d8281c") +
        placed(
          456,
          222,
          1.32,
          0,
          posed({
            at: [0, 0],
            look: -1,
            skin: "#8a3c1c",
            pelt: "#d8a030",
            ...STANDING,
            arms: [
              [
                [16, -34],
                [30, -42],
              ],
              [
                [-10, -16],
                [4, -10],
              ],
            ],
          }),
        ) +
        bar(420, 182, 398, 122, 6, "#8a929c", 6),
    ) +
    fineLines(
      oval(326, 126, 5, 5, "#fff") +
        oval(325, 126, 3, 3, COAL) +
        strokes(
          Array.from({ length: 30 }, (unused, k) => [
            116 + k * 12.6 + (k % 3) * 2,
            284,
            k % 2 ? 5 : 0,
            12,
          ]),
          4,
          "#5a3420",
        ) +
        strokes(
          Array.from({ length: 5 }, (unused, k) => [116, 116 + k * 28, 18, k % 2 ? 4 : -3]),
          4,
          "#5a3420",
        ),
    ) +
    pigment(
      bar(424, 366, 560, 296, 10, "#e8c060", 8) + inked("M426 356 400 382 432 372Z", COAL, "", 3),
    )
  );
};

const disputing = () => {
  const arch = "M40 400V170C40-34 560-34 560 170V400H506V176C506 40 94 40 94 176V400Z";
  const sage = townsman(196, 392, 1.22, 1, {
    robe: "#f8f4e8",
    trim: "#2c6ab0",
    skin: "#c07848",
    hair: "short",
    hairColour: "#e8e4dc",
    arms: [
      [
        [44, -146],
        [66, -196],
      ],
      [
        [26, -96],
        [56, -84],
      ],
    ],
  });
  const pupil = townsman(424, 392, 1.02, -1, {
    robe: "#c8541c",
    trim: "#f8d860",
    skin: "#a85a30",
    hair: "short",
    arms: [
      [
        [40, -112],
        [70, -120],
      ],
    ],
  });
  return (
    spray(300, 230, 210, 190, "#f8d890", 0.9) +
    pigment(
      inked(arch, "#d8ccb8", spray(140, 90, 150, 120, "#ffffff", 0.9), 12) +
        stroke(
          "M42 210H92M42 290H92M508 210H558M508 290H558M74 110 116 132M150 50 172 88M250 22 256 62M350 22 344 62M450 50 428 88M526 110 484 132",
          6,
          "#7a6a58",
        ) +
        sage.paint +
        pupil.paint +
        inked(
          "M190 180C204 196 218 198 236 200 242 228 232 262 214 276 196 254 186 216 190 180Z",
          "#f4f0e8",
          "",
          7,
        ),
    ) +
    fineLines(
      sage.lines +
        pupil.lines +
        stroke("M212 206 214 262M224 210 222 250M202 200 206 240", 4, "#a8a090") +
        stroke("M258 374a48 15 0 1 1 96 0a48 15 0 1 1-96 0M264 382 306 359 346 382Z", 6, "#7a3a1c"),
    )
  );
};

export const TECHS = {
  Heroism: { seed: 432, draw: lionWrestler },
  Literature: { seed: 433, draw: storyScroll },
  Philosophy: { seed: 434, draw: disputing },
};
