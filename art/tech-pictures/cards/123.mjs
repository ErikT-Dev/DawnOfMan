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
  HIDE,
  OCHRE,
  RED_OCHRE,
  RUST,
  SOOT,
  STRAW,
} from "../palette.mjs";
import { bulk, farHerd, fist, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { around, limb, limbs, placed } from "../shapes.mjs";

const copperHides = () => {
  const ingot = (x, tone) =>
    patch(
      `M${x - 88} 34C${x - 40} 58 ${x + 40} 58 ${x + 88} 34 ${x + 62} 100 ${x + 62} 180 ${x + 88} 248 ${x + 40} 224 ${x - 40} 224 ${x - 88} 248 ${x - 62} 180 ${x - 62} 100 ${x - 88} 34Z`,
      tone,
      spray(x - 30, 90, 70, 70, STRAW, 0.9) + spray(x + 20, 246, 100, 60, BLOOD, 1),
    );
  const carrier = (x, look, pelt) =>
    inPose("standing", {
      at: [x, 334],
      size: 0.46,
      look,
      skin: OCHRE,
      light: CHALK,
      pelt,
      hair: "short",
      arms: [
        [
          [-34, -108],
          [-20, -160],
        ],
        [
          [44, -112],
          [34, -160],
        ],
      ],
    });
  const team = [carrier(110, 1, BLOOD), carrier(222, 1, CREAM), carrier(334, 1, BLOOD)];
  const load = (x) =>
    patch(
      `M${x - 40} 236C${x - 14} 246 ${x + 14} 246 ${x + 40} 236 ${x + 30} 246 ${x + 30} 256 ${x + 40} 268 ${x + 14} 258 ${x - 14} 258 ${x - 40} 268 ${x - 30} 256 ${x - 30} 246 ${x - 40} 236Z`,
      RUST,
      spray(x - 10, 242, 30, 10, STRAW, 1),
    );
  return (
    spray(300, 140, 330, 160, "#a4683a", 0.55) +
    pigment(
      patch("M-10 384C150 374 440 376 610 386V420H-10Z", SOOT) +
        [102, 300, 498].map((x, k) => ingot(x, k === 1 ? RED_OCHRE : RUST)).join("") +
        painted(team) +
        [116, 228, 340].map(load).join("") +
        patch(
          "M424 376C420 330 446 300 500 300S578 330 574 376C530 386 470 386 424 376Z",
          HIDE,
          spray(480, 316, 50, 30, CLAY, 1),
        ) +
        [
          [452, 298, RUST],
          [496, 288, RED_OCHRE],
          [540, 298, RUST],
        ]
          .map(([x, y, tone]) =>
            shaded(oval(x, y, 27, 17, tone), spray(x - 6, y - 7, 20, 12, STRAW, 1)),
          )
          .join(""),
    ) +
    fineLines(
      lined(team) +
        [102, 300, 498]
          .map(
            (x) =>
              dots(
                [
                  [x - 66, 56],
                  [x + 66, 56],
                  [x - 66, 226],
                  [x + 66, 226],
                ],
                5,
                CREAM,
              ) +
              dots(
                [
                  [x - 34, 96],
                  [x + 20, 84],
                  [x + 38, 128],
                  [x - 12, 132],
                  [x - 40, 164],
                  [x + 14, 176],
                  [x + 44, 192],
                  [x - 20, 204],
                ],
                4.4,
                SOOT,
              ),
          )
          .join("") +
        stroke("M430 350Q500 362 568 350", 6, OCHRE) +
        dots(
          [
            [20, 396],
            [170, 394],
            [290, 396],
            [400, 394],
          ],
          5,
          CLAY,
        ),
    )
  );
};

const bladesOnTheRound = () => {
  const blade = ([x, y], k) =>
    placed(
      x,
      y,
      1,
      90 + k * 40,
      patch(
        "M-13 58C-20 20-18-30 0-76 16-34 20 16 14 56Z",
        COAL,
        spray(-7, -10, 7, 50, "#a89c8c", 1),
      ) + stroke("M4-46 6 40", 4, "#6d6157"),
    );
  const payer = fist({
    at: [508, 214],
    size: 0.96,
    flip: -1,
    turn: -6,
    skin: RUST,
    light: STRAW,
    shade: BLOOD,
    elbow: [-240, -30],
  });
  return (
    spray(270, 210, 300, 200, "#e8c27a", 0.35) +
    hand(48, 48, 0.54, -10, BLOOD) +
    farHerd([
      ["stag", 536, 70, 0.28, -1],
      ["bison", 556, 366, 0.6],
    ]) +
    pigment(
      patch(
        "M60 212C58 92 150 16 264 14 384 16 466 96 466 208 464 322 378 398 262 398 146 396 64 326 60 212Z",
        RED_OCHRE,
        spray(200, 110, 160, 110, RUST, 1) + spray(300, 400, 200, 80, SOOT, 0.7),
      ) +
        around(9, 264, 208, 112, 108, 0, Math.PI * 2)
          .slice(1)
          .map((place, k) => blade(place, k + 1))
          .join("") +
        placed(
          424,
          212,
          1,
          90,
          patch(
            "M-13 58C-20 20-18-30 0-76 16-34 20 16 14 56Z",
            COAL,
            spray(-7, -10, 7, 50, "#a89c8c", 1),
          ),
        ) +
        payer.paint +
        shaded(oval(264, 208, 25, 24, CREAM), spray(256, 200, 20, 16, CHALK, 1)),
    ) +
    fineLines(
      payer.lines +
        dots(around(40, 264, 207, 190, 180), 4.6, CREAM) +
        dots(around(8, 264, 208, 14, 13), 3.4, BLOOD) +
        dots(
          [
            [30, 330],
            [44, 350],
            [26, 366],
            [500, 130],
            [520, 120],
          ],
          5,
          BLOOD,
        ),
    )
  );
};

const shellsForAPig = () => {
  const lengths = [4, 5, 7, 6, 4, 5, 6];
  const shells = lengths.flatMap((count, k) =>
    Array.from({ length: count }, (unused, row) => [62 + k * 80, 66 + row * 31]),
  );
  const buyer = inPose("standing", {
    at: [66, 314],
    size: 0.54,
    skin: COAL,
    light: HIDE,
    pelt: OCHRE,
    hair: "short",
    arms: [
      [
        [34, -44],
        [66, -26],
      ],
      [
        [36, -36],
        [68, -18],
      ],
    ],
  });
  const trunk = [
    [
      [424, 332, 62],
      [476, 330, 70],
      [528, 334, 60],
    ],
    [
      [426, 330, 46],
      [390, 342, 36],
      [368, 350, 23],
    ],
    [
      [430, 352, 20],
      [432, 390, 13],
    ],
    [
      [526, 352, 22],
      [530, 390, 13],
    ],
  ];
  return (
    spray(300, 120, 320, 150, "#c2562f", 0.6) +
    pigment(
      patch("M-10 382C150 374 440 376 610 384V420H-10Z", SOOT) +
        strokes(
          lengths.map((count, k) => [62 + k * 80, 30, 0, 20 + count * 31]),
          5,
          SOOT,
        ) +
        bulk(
          [
            [
              [-20, 28, 25],
              [300, 22, 27],
              [620, 28, 25],
            ],
          ],
          BRIGHT,
          { light: STRAW, shade: HIDE },
        ) +
        limbs(
          lengths.map((unused, k) => [
            [62 + k * 80, 16, 17],
            [62 + k * 80, 40, 17],
          ]),
          CREAM,
        ) +
        shells
          .map(([x, y], k) =>
            shaded(
              oval(x, y, 21, 14, k % 3 === 0 ? BONE : CREAM),
              spray(x - 6, y - 5, 16, 8, CHALK, 1) + spray(x + 4, y + 13, 20, 7, CLAY, 0.9),
            ),
          )
          .join("") +
        buyer.paint +
        limbs(
          [
            [
              [448, 354, 18],
              [452, 388, 12],
            ],
            [
              [506, 354, 18],
              [506, 388, 12],
            ],
          ],
          HIDE,
        ) +
        bulk(trunk, OCHRE, { light: CHALK, shade: HIDE }) +
        limb(
          [
            [402, 318, 17],
            [388, 326, 7],
          ],
          HIDE,
        ) +
        oval(486, 322, 20, 14, SOOT),
    ) +
    fineLines(
      buyer.lines +
        strokes(
          shells.map(([x, y]) => [x - 10, y, 20, 0]),
          5,
          HIDE,
        ) +
        stroke("M102 302Q240 400 398 344", 5, CREAM) +
        oval(384, 338, 3.6, 3.4, COAL) +
        dots([[361, 350]], 3, SOOT) +
        stroke("M556 324q14-10 8 6t10-2", 5, OCHRE) +
        dots(
          [
            [160, 396],
            [240, 400],
            [330, 396],
            [570, 396],
          ],
          5,
          CLAY,
        ),
    )
  );
};

export const TECHS = {
  "Metal Money": { seed: 368, draw: copperHides },
  "Obsidian Money": { seed: 369, draw: bladesOnTheRound },
  Currency: { seed: 370, draw: shellsForAPig },
};
