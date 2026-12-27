import {
  H,
  dots,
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
import { around, limb, line, placed } from "../shapes.mjs";

const toolsOnDarkCloth = () => {
  const polisher = fist({
    at: [500, 166],
    size: 0.86,
    flip: -1,
    turn: -8,
    skin: RUST,
    light: STRAW,
    shade: BLOOD,
    elbow: [-230, 40],
  });
  return (
    spray(300, 60, 320, 100, "#f0c080", 0.6) +
    farHerd([
      ["stag", 110, 36, 0.22],
      ["bison", 480, 40, 0.55],
    ]) +
    hand(300, 38, 0.44, 0, BLOOD) +
    pigment(
      patch(
        "M-10 78C150 66 440 72 610 82V360C440 368 150 362-10 356Z",
        SOOT,
        spray(300, 200, 330, 120, EARTH, 0.8),
      ) +
        limb(
          [
            [92, 340, 25],
            [96, 236, 25],
          ],
          BLOOD,
        ) +
        patch(
          "M74 240C56 138 128 82 284 156 196 142 128 160 122 240Z",
          BRIGHT,
          spray(130, 136, 60, 40, CHALK, 1) + spray(230, 160, 70, 26, HIDE, 0.6),
        ) +
        bulk(
          [
            [
              [182, 342, 13],
              [174, 268, 21],
              [208, 208, 23],
              [242, 268, 21],
              [234, 342, 13],
            ],
          ],
          BRIGHT,
          { light: CHALK, shade: HIDE },
        ) +
        patch(
          "M300 98C346 116 388 116 432 98 418 130 420 172 434 206 390 194 342 194 298 206 312 172 314 130 300 98Z",
          BRIGHT,
          spray(344, 130, 44, 34, CHALK, 1) + spray(380, 206, 80, 26, HIDE, 0.9),
        ) +
        limb(
          [
            [366, 200, 17],
            [366, 292, 15],
          ],
          HIDE,
        ) +
        shaded(
          stroke(line([...around(12, 366, 316, 19, 19), [385, 316]]), 13, BRIGHT),
          spray(356, 306, 20, 16, CHALK, 1),
        ) +
        patch(
          "M400 132C420 112 470 112 500 126 520 160 500 210 470 224 440 220 410 200 396 176Z",
          CREAM,
          spray(430, 130, 40, 30, CHALK, 1) + spray(470, 220, 60, 30, CLAY, 0.9),
        ) +
        polisher.paint,
    ) +
    fineLines(
      polisher.lines +
        stroke("M-10 98Q300 88 610 102M-10 338Q300 350 610 342", 7, CREAM) +
        strokes(
          [
            [82, 262, 24, 6],
            [82, 282, 24, 6],
            [82, 302, 24, 6],
            [358, 236, 16, 5],
            [358, 252, 16, 5],
          ],
          5,
          OCHRE,
        ) +
        dots(
          [
            [440, 296],
            [470, 306],
            [500, 290],
            [528, 308],
            [556, 294],
            [486, 326],
            [540, 328],
          ],
          5,
          OCHRE,
        ) +
        dots(
          [
            [40, 390],
            [120, 384],
            [220, 392],
            [340, 386],
            [450, 392],
            [560, 384],
          ],
          5,
          BLOOD,
        ),
    )
  );
};

const brightPour = () => {
  const caster = inPose("standing", {
    at: [496, 234],
    size: 1.06,
    look: -1,
    skin: COAL,
    light: HIDE,
    pelt: OCHRE,
    hair: "short",
    arms: [
      [
        [34, -52],
        [78, -70],
      ],
      [
        [30, -44],
        [66, -58],
      ],
    ],
  });
  const flow = (width, colour) =>
    limb(
      [
        [224, 120, width * 0.8],
        [206, 160, width],
        [204, 230, width],
        [204, 300, width * 1.1],
      ],
      colour,
    );
  return (
    spray(210, 220, 220, 180, "#c2562f", 0.65) +
    hand(566, 50, 0.52, 8, BLOOD) +
    farHerd([
      ["stag", 70, 76, 0.28],
      ["stag", 126, 88, 0.2],
    ]) +
    pigment(
      patch("M-10 384C150 376 440 378 610 386V420H-10Z", EARTH) +
        limb(
          [
            [330, 130, 16],
            [440, 172, 16],
          ],
          HIDE,
        ) +
        placed(
          292,
          112,
          1.1,
          -40,
          patch(
            "M-54-42H54C56 12 38 48 0 50-38 48-56 12-54-42Z",
            "#6d6157",
            spray(-20, -10, 40, 40, CHALK, 0.8) + spray(20, 44, 50, 30, COAL, 0.8),
          ) + oval(0, -40, 50, 13, BRIGHT),
        ) +
        patch(
          "M84 282C160 274 260 274 328 282L322 396H90Z",
          SOOT,
          spray(150, 300, 90, 40, HIDE, 1),
        ) +
        shaded(
          flow(34, RED_OCHRE),
          `<g filter="url(#melt)">${flow(20, BRIGHT)}${flow(8, CHALK)}</g>`,
        ) +
        patch(
          "M188 292H222V322C250 324 270 314 290 304 300 328 300 352 290 376 264 364 240 356 222 356H188C160 356 144 364 120 376 110 352 110 328 120 304 144 314 160 324 188 322Z",
          BRIGHT,
          spray(204, 320, 70, 34, CHALK, 1) +
            spray(120, 346, 26, 44, RUST, 0.9) +
            spray(292, 346, 26, 44, RUST, 0.9),
        ) +
        [
          [32, 376],
          [64, 376],
          [48, 354],
        ]
          .map(([x, y]) =>
            patch(
              `M${x - 20} ${y + 12}L${x - 12} ${y - 10}H${x + 12}L${x + 20} ${y + 12}Z`,
              HIDE,
              spray(x - 4, y - 8, 18, 12, OCHRE, 1),
            ),
          )
          .join("") +
        caster.paint +
        patch(
          "M452 74C456 34 512 32 520 78 530 116 530 142 526 168L494 158C500 134 498 106 486 84 474 78 462 76 452 80Z",
          BLOOD,
          spray(500, 60, 34, 34, RUST, 1),
        ),
    ) +
    fineLines(
      caster.lines +
        dots(
          [
            [150, 200],
            [166, 240],
            [140, 254],
            [250, 216],
            [268, 246],
            [246, 262],
            [120, 226],
            [290, 210],
            [162, 170],
          ],
          5,
          RED_OCHRE,
        ) +
        strokes(
          [
            [166, 268, -18, -16],
            [150, 280, -24, -6],
            [244, 268, 18, -16],
            [258, 280, 24, -6],
          ],
          6,
          RUST,
        ) +
        dots(
          [
            [100, 300],
            [312, 300],
            [100, 384],
            [312, 384],
          ],
          5,
          CLAY,
        ),
    )
  );
};

const paleStar = () => {
  const star = around(10, 292, 212, 1, 1, -Math.PI / 2, Math.PI * 1.5).map(([x, y], k) => {
    const r = k % 2 === 0 ? 182 : 80;
    return [292 + (x - 292) * r, 212 + (y - 212) * r];
  });
  const pebbles = Array.from({ length: 74 }, (unused, k) => [
    (k * 97) % 620,
    (k * 61 + Math.floor(k / 9) * 13) % 420,
    20 + ((k * 7) % 14),
  ]);
  const trader = inPose("standing", {
    at: [560, 292],
    size: 0.62,
    look: -1,
    skin: RUST,
    light: STRAW,
    pelt: CREAM,
    hair: "bun",
    arms: [
      [
        [24, -46],
        [44, -12],
      ],
      [
        [36, -80],
        [62, -110],
      ],
    ],
  });
  return (
    spray(292, 210, 300, 200, "#b08a68", 0.4) +
    pigment(
      pebbles
        .map(([x, y, r], k) =>
          shaded(
            oval(x, y, r, r * 0.76, [SOOT, EARTH, "#4a3a30", COAL, HIDE][k % 5]),
            spray(x - 6, y - 7, r, r * 0.6, k % 5 === 4 ? CLAY : "#6d6157", 0.8),
          ),
        )
        .join("") +
        patch(
          `M${star.map(([x, y]) => `${x.toFixed(0)} ${y.toFixed(0)}`).join("L")}Z`,
          "#b8aea0",
          spray(250, 160, 120, 120, CHALK, 1) +
            spray(240, 290, 60, 90, CHALK, 0.8) +
            spray(380, 280, 80, 90, "#6d6157", 0.9),
        ) +
        shaded(oval(292, 212, 24, 23, "#8d8073"), spray(284, 204, 18, 16, CHALK, 1)) +
        trader.paint,
    ) +
    fineLines(
      trader.lines +
        strokes(
          star
            .filter((unused, k) => k % 2 === 0)
            .map(([x, y]) => [
              292 + (x - 292) * 0.24,
              212 + (y - 212) * 0.24,
              (x - 292) * 0.56,
              (y - 212) * 0.56,
            ]),
          6,
          "#6d6157",
        ) +
        placed(
          -2,
          26,
          1,
          0,
          stroke(
            "M470 214 524 206M472 214 460 244M472 214 486 244M522 206 512 236M522 206 536 236",
            4,
            OCHRE,
          ) + stroke("M458 246Q473 260 488 246M510 238Q524 252 538 238", 7, BRIGHT),
        ) +
        dots(
          [
            [60, 60],
            [110, 130],
            [480, 60],
            [560, 110],
            [40, 220],
            [90, 340],
            [420, 370],
          ],
          5,
          CHALK,
        ),
    )
  );
};

export const TECHS = {
  "Bronze Tools": { seed: 343, draw: toolsOnDarkCloth },
  Bronze: { seed: 344, draw: brightPour },
  Tin: { seed: 345, draw: paleStar },
};
