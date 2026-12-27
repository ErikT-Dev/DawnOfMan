import { lined, painted } from "../figures.mjs";
import { dots, fineLines, hand, oval, pigment, shaded, spray, stroke, strokes } from "../paint.mjs";
import {
  BLOOD,
  BONE,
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
import { bulk, farHerd, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, placed } from "../shapes.mjs";

const goldenGiant = () => {
  const admirer = (x, look, skin, pelt, hair) =>
    inPose("standing", {
      at: [x, 318],
      size: 0.5,
      look,
      skin,
      light: skin === COAL ? HIDE : STRAW,
      pelt,
      hair,
      arms: [
        [
          [26, -110],
          [36, -160],
        ],
        [
          [40, -90],
          [66, -132],
        ],
      ],
    });
  const crowd = [
    admirer(56, 1, COAL, OCHRE, "bun"),
    admirer(128, 1, RED_OCHRE, CREAM, "short"),
    admirer(486, -1, COAL, CREAM, "short"),
    admirer(556, -1, RED_OCHRE, COAL, "bun"),
  ];
  const body = [
    [
      [296, 176, 66],
      [298, 136, 74],
      [300, 104, 60],
    ],
    [
      [300, 100, 26],
      [300, 74, 24],
    ],
    [
      [332, 104, 36],
      [392, 86, 30],
      [448, 58, 24],
      [468, 48, 17],
    ],
    [
      [268, 106, 36],
      [238, 146, 28],
      [262, 184, 22],
    ],
    [
      [280, 182, 42],
      [272, 236, 32],
      [270, 290, 24],
      [254, 300, 20],
    ],
    [
      [318, 182, 42],
      [326, 236, 32],
      [328, 290, 24],
      [346, 300, 20],
    ],
  ];
  return (
    spray(300, 140, 260, 170, "#f0dcae", 0.7) +
    hand(48, 48, 0.5, -10, BLOOD) +
    farHerd([
      ["stag", 130, 86, 0.26],
      ["stag", 548, 110, 0.24, -1],
    ]) +
    pigment(
      patch("M-10 384C150 374 440 376 610 386V420H-10Z", HIDE) +
        painted(crowd) +
        patch("M224 306H376L386 334H214Z", SOOT, spray(270, 312, 70, 16, HIDE, 1)) +
        patch("M232 332H368V392H232Z", BLOOD, spray(270, 344, 60, 30, RUST, 1)) +
        bulk(body, BRIGHT, {
          light: CHALK,
          shade: HIDE,
          more: spray(284, 130, 40, 60, CHALK, 0.8) + spray(334, 170, 24, 90, HIDE, 0.7),
        }) +
        shaded(
          oval(300, 46, 30, 34, BRIGHT),
          spray(290, 34, 24, 26, CHALK, 1) + spray(318, 70, 24, 24, HIDE, 0.8),
        ) +
        patch(
          "M266 178H334L342 224 300 236 258 224Z",
          OCHRE,
          spray(286, 190, 40, 24, CHALK, 0.9) + spray(320, 226, 40, 20, HIDE, 0.9),
        ),
    ) +
    fineLines(
      lined(crowd) +
        stroke("M270 36C280 20 320 20 330 36", 7, HIDE) +
        dots(
          [
            [289, 46],
            [311, 46],
          ],
          4,
          SOOT,
        ) +
        stroke("M300 48V56M291 64H309", 4, HIDE) +
        stroke("M300 124V164M284 184 280 222M300 186V228M316 184 320 222", 4, HIDE) +
        stroke(
          "M240 372 256 352 272 372 288 352 304 372 320 352 336 372 352 352 362 368",
          6,
          OCHRE,
        ) +
        strokes(
          [
            [230, 40, -20, -8],
            [232, 74, -22, 4],
            [362, 26, 14, -12],
            [388, 130, 20, 8],
          ],
          6,
          RED_OCHRE,
        ) +
        dots(
          [
            [410, 392],
            [430, 386],
            [196, 390],
            [176, 396],
          ],
          5,
          OCHRE,
        ),
    )
  );
};

const mouldOpened = () => {
  const half = (more) =>
    patch(
      "M-122-84C-60-94 60-94 122-84 130-30 130 40 122 88 60 98-60 98-122 88-130 40-130-30-122-84Z",
      BONE,
      spray(-50, -60, 110, 50, CHALK, 1) + spray(60, 90, 130, 40, CLAY, 0.9),
    ) + more;
  const axe =
    "M-96-22C-50-16-6-20 34-34 60-44 76-54 84-68 104-28 104 28 84 68 76 54 60 44 34 34-6 20-50 16-96 22Z";
  const caster = inPose("standing", {
    at: [512, 304],
    size: 0.6,
    look: -1,
    skin: COAL,
    light: HIDE,
    pelt: OCHRE,
    hair: "bun",
    arms: [
      [
        [24, -46],
        [60, -48],
      ],
      [
        [30, -40],
        [66, -34],
      ],
    ],
  });
  return (
    spray(300, 160, 320, 190, "#c2562f", 0.6) +
    hand(560, 48, 0.5, 10, OCHRE) +
    farHerd([["stag", 420, 60, 0.24, -1]], CLAY, 0.6) +
    pigment(
      patch(
        "M-10 340C150 326 440 330 610 344V420H-10Z",
        OCHRE,
        spray(300, 344, 300, 24, STRAW, 0.9) + spray(300, 410, 320, 40, HIDE, 0.9),
      ) +
        placed(
          158,
          116,
          1,
          -8,
          half(
            patch(axe, SOOT, spray(20, -20, 90, 30, COAL, 1) + spray(30, 40, 80, 24, HIDE, 0.8)),
          ),
        ) +
        placed(
          298,
          276,
          1.16,
          6,
          half(
            spray(6, 24, 120, 50, HIDE, 0.7) +
              placed(
                0,
                -4,
                1,
                0,
                patch(
                  axe,
                  BRIGHT,
                  spray(20, -24, 90, 34, CHALK, 1) +
                    spray(80, 0, 24, 70, CHALK, 0.8) +
                    spray(0, 34, 100, 24, HIDE, 0.8),
                ),
              ),
          ),
        ) +
        caster.paint +
        limb(
          [
            [472, 280, 7],
            [424, 262, 7],
          ],
          SOOT,
        ) +
        limb(
          [
            [472, 286, 7],
            [424, 294, 7],
          ],
          SOOT,
        ),
    ) +
    fineLines(
      caster.lines +
        dots(
          [
            [54, 62],
            [250, 36],
            [68, 196],
            [262, 174],
          ],
          8,
          HIDE,
        ) +
        dots(
          [
            [176, 188],
            [434, 212],
            [166, 350],
            [424, 368],
          ],
          8,
          HIDE,
        ) +
        strokes(
          [
            [230, 238, 0, 34],
            [246, 236, 0, 38],
          ],
          5,
          HIDE,
        ) +
        strokes(
          [
            [196, 222, -14, -12],
            [300, 172, 0, -18],
            [404, 200, 14, -12],
            [450, 236, 18, -4],
          ],
          6,
          STRAW,
        ) +
        dots(
          [
            [40, 376],
            [90, 390],
            [480, 398],
            [560, 396],
            [130, 376],
            [30, 350],
          ],
          5,
          HIDE,
        ),
    )
  );
};

const hammerOnTheAnvil = () => {
  return (
    spray(280, 220, 280, 170, "#c2562f", 0.75) +
    hand(48, 48, 0.5, -10, OCHRE) +
    farHerd(
      [
        ["stag", 120, 64, 0.26],
        ["stag", 548, 330, 0.24, -1],
      ],
      CLAY,
      0.6,
    ) +
    pigment(
      patch(
        "M196 330H400L416 420H180Z",
        HIDE,
        spray(260, 344, 80, 50, CLAY, 1) + spray(380, 410, 80, 50, SOOT, 0.9),
      ) +
        limb(
          [
            [190, 352, 15],
            [406, 352, 15],
          ],
          SOOT,
        ) +
        patch(
          "M34 246C80 236 130 232 176 230H452L444 268C400 274 366 284 356 304L378 336H216L238 304C230 288 200 282 160 280 110 278 60 268 34 246Z",
          "#7a6d61",
          spray(220, 236, 180, 22, CHALK, 1) + spray(320, 320, 160, 40, COAL, 0.9),
        ) +
        shaded(
          limb(
            [
              [196, 222, 23],
              [384, 220, 23],
            ],
            RED_OCHRE,
          ),
          spray(296, 214, 80, 20, STRAW, 1) + spray(296, 216, 40, 12, CHALK, 1),
        ) +
        placed(
          306,
          134,
          1,
          28,
          limb(
            [
              [30, -22, 30],
              [330, -22, 30],
            ],
            OCHRE,
          ) +
            spray(180, -32, 160, 10, CHALK, 0.8) +
            patch(
              "M-46-84C-16-92 20-92 48-84L42-46V28L52 62C20 72-20 72-52 62L-42 28V-46Z",
              "#a89c8c",
              spray(-20, -60, 50, 40, CHALK, 1) + spray(26, 50, 60, 50, COAL, 0.85),
            ) +
            shaded(oval(0, -22, 17, 15, OCHRE)),
        ),
    ) +
    fineLines(
      strokes(
        [
          [170, 196, -44, -26],
          [160, 172, -30, -34],
          [206, 176, -14, -40],
          [150, 214, -50, -6],
          [400, 196, 40, -22],
          [414, 212, 50, -4],
          [384, 178, 24, -34],
        ],
        7,
        STRAW,
      ) +
        dots(
          [
            [84, 150],
            [110, 112],
            [184, 104],
            [64, 200],
            [470, 140],
            [500, 180],
            [520, 214],
            [440, 130],
            [150, 130],
          ],
          5.5,
          BRIGHT,
        ) +
        strokes(
          [
            [430, 14, 14, 26],
            [452, 26, 14, 26],
            [474, 38, 14, 26],
          ],
          6,
          BLOOD,
        ) +
        dots(
          [
            [196, 352],
            [230, 352],
            [366, 352],
            [400, 352],
          ],
          5,
          OCHRE,
        ) +
        strokes(
          [
            [250, 376, 4, 26],
            [300, 372, 0, 30],
            [350, 376, -4, 26],
          ],
          5,
          EARTH,
        ),
    )
  );
};

export const TECHS = {
  "Bronze Sculpture": { seed: 410, draw: goldenGiant },
  "Metal Casting": { seed: 411, draw: mouldOpened },
  Hammer: { seed: 412, draw: hammerOnTheAnvil },
};
