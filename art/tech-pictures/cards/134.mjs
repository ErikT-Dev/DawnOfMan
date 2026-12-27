import { face, lined, painted } from "../figures.mjs";
import { dots, fineLines, hand, oval, pigment, shaded, spray, stroke, strokes } from "../paint.mjs";
import {
  BLOOD,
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
import { bulk, farHerd, patch, softly } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs, placed } from "../shapes.mjs";

const shrineBearers = () => {
  const priest = (x, look = 1) => {
    const { paint, lines } = face({
      at: [x + 6, 178],
      size: 0.86,
      look,
      skin: COAL,
      light: HIDE,
      hair: "short",
      hairColour: COAL,
    });
    return {
      paint:
        limbs(
          [
            [
              [x - 12, 356, 17],
              [x - 10, 380, 15],
              [x + 4, 384, 12],
            ],
            [
              [x + 14, 356, 17],
              [x + 18, 380, 15],
              [x + 32, 384, 12],
            ],
          ],
          COAL,
        ) +
        limb(
          [
            [x, 214, 26],
            [x + 2, 190, 24],
          ],
          COAL,
        ) +
        bulk(
          [
            [
              [x, 226, 50],
              [x, 280, 62],
              [x, 350, 78],
            ],
          ],
          CREAM,
          { light: CHALK, shade: CLAY },
        ) +
        paint +
        limb(
          [
            [x + 4, 232, 23],
            [x + 26, 206, 18],
            [x + 24, 172, 15],
          ],
          COAL,
        ),
      lines:
        lines +
        dots(
          [-2, -1, 0, 1, 2].map((k) => [x + k * 9, 218 + 6 - k * k * 1.4]),
          4.4,
          OCHRE,
        ) +
        stroke(`M${x - 32} 332Q${x} 342 ${x + 32} 332`, 7, BLOOD) +
        stroke(`M${x - 14} 240 ${x + 16} 300`, 7, BLOOD),
    };
  };
  const priests = [priest(70), priest(196), priest(404), priest(530)];
  return (
    spray(300, 110, 300, 140, "#f0dcae", 0.6) +
    hand(44, 44, 0.5, -10, BLOOD) +
    farHerd([
      ["stag", 120, 76, 0.24],
      ["stag", 500, 70, 0.24, -1],
    ]) +
    pigment(
      patch("M-10 380C150 370 440 372 610 382V420H-10Z", HIDE) +
        patch(
          "M222 66H378V164H222Z",
          RED_OCHRE,
          spray(260, 80, 80, 50, RUST, 1) + spray(350, 160, 70, 40, SOOT, 0.6),
        ) +
        patch(
          "M198 72C240 54 276 30 300 2 324 30 360 54 402 72Z",
          BRIGHT,
          spray(276, 42, 60, 30, CHALK, 1) + spray(360, 72, 60, 20, HIDE, 0.8),
        ) +
        patch("M262 164V112C268 78 332 78 338 112V164Z", COAL) +
        limb(
          [
            [300, 158, 26],
            [300, 132, 19],
          ],
          BRIGHT,
        ) +
        shaded(oval(300, 112, 13, 13, BRIGHT), spray(296, 108, 10, 9, CHALK, 1)) +
        limb(
          [
            [10, 172, 17],
            [590, 170, 17],
          ],
          SOOT,
        ) +
        limb(
          [
            [214, 160, 15],
            [386, 160, 15],
          ],
          OCHRE,
        ) +
        painted(priests) +
        limbs(
          [
            [
              [262, 332, 8],
              [262, 384, 8],
            ],
            [
              [338, 332, 8],
              [338, 384, 8],
            ],
          ],
          SOOT,
        ) +
        patch(
          "M244 336H356C350 314 328 306 300 306S250 314 244 336Z",
          BRIGHT,
          spray(280, 314, 40, 16, CHALK, 1),
        ),
    ) +
    fineLines(
      lined(priests) +
        dots(
          [
            [236, 90],
            [236, 118],
            [236, 146],
            [364, 90],
            [364, 118],
            [364, 146],
          ],
          5,
          OCHRE,
        ) +
        strokes(
          [
            [230, 62, 10, -8],
            [262, 44, 8, -10],
            [330, 34, 8, 10],
            [360, 54, 10, 8],
          ],
          5,
          BLOOD,
        ) +
        strokes(
          [
            [280, 296, -4, -18],
            [300, 292, 0, -22],
            [320, 296, 4, -18],
          ],
          5,
          BLOOD,
        ) +
        dots(
          [
            [140, 398],
            [220, 392],
            [300, 398],
            [470, 394],
          ],
          5,
          CLAY,
        ),
    )
  );
};

const swingingBurner = () => {
  const plume = (points) =>
    softly([points], "#d2c6b2", 10) +
    softly([points.map(([x, y, width]) => [x, y, width * 0.4])], CHALK, 6);
  const bowed = face({
    at: [512, 306],
    size: 1.9,
    look: -1,
    turn: -16,
    skin: RED_OCHRE,
    light: STRAW,
    hair: "bun",
    hairColour: COAL,
  });
  return (
    spray(250, 260, 240, 160, "#c98a2e", 0.5) +
    hand(46, 48, 0.5, -10, OCHRE) +
    farHerd([["stag", 66, 176, 0.26]], CLAY, 0.6) +
    plume([
      [236, 170, 18],
      [204, 130, 30],
      [246, 88, 34],
      [196, 44, 38],
      [226, -10, 44],
    ]) +
    plume([
      [290, 170, 18],
      [336, 136, 28],
      [312, 92, 34],
      [380, 56, 40],
      [456, 66, 34],
      [540, 30, 40],
    ]) +
    pigment(
      limb(
        [
          [494, 420, 130],
          [540, 360, 84],
        ],
        CREAM,
      ) +
        bowed.paint +
        patch(
          "M160 262C164 190 210 164 262 164S360 190 364 262Z",
          BRIGHT,
          spray(220, 190, 70, 50, CHALK, 1) + spray(340, 250, 60, 40, HIDE, 0.8),
        ) +
        patch(
          "M160 276H364C362 340 318 368 290 372L312 396H212L234 372C206 368 162 340 160 276Z",
          OCHRE,
          spray(206, 300, 60, 40, CHALK, 1) + spray(310, 370, 90, 50, HIDE, 0.95),
        ) +
        limb(
          [
            [150, 270, 21],
            [374, 270, 21],
          ],
          BLOOD,
        ) +
        shaded(oval(262, 158, 17, 15, BLOOD), spray(256, 152, 12, 10, RUST, 1)) +
        [
          [208, 226],
          [262, 206],
          [316, 226],
          [236, 240],
          [288, 240],
        ]
          .map(([x, y]) => shaded(oval(x, y, 13, 12, SOOT), spray(x, y + 2, 11, 10, RED_OCHRE, 1)))
          .join(""),
    ) +
    fineLines(
      bowed.lines +
        dots(
          Array.from({ length: 13 }, (unused, k) => [160 + k * 7.6, 256 - k * 20.6]),
          5.4,
          STRAW,
        ) +
        dots(
          Array.from({ length: 13 }, (unused, k) => [364 - k * 7.6, 256 - k * 20.6]),
          5.4,
          STRAW,
        ) +
        stroke(
          "M172 304 194 322 216 304 238 322 260 304 282 322 304 304 326 322 348 304",
          7,
          BLOOD,
        ) +
        dots(
          [
            [176, 270],
            [208, 270],
            [240, 270],
            [272, 270],
            [304, 270],
            [336, 270],
          ],
          5,
          CREAM,
        ) +
        [
          [56, 336],
          [88, 356],
          [50, 378],
          [100, 392],
        ]
          .map(([x, y]) =>
            patch(
              `M${x} ${y - 17}C${x + 14} ${y} ${x + 10} ${y + 12} ${x} ${y + 12}S${x - 14} ${y} ${x} ${y - 17}Z`,
              BRIGHT,
              spray(x - 3, y, 9, 10, CHALK, 1),
            ),
          )
          .join("") +
        stroke("M446 402Q490 376 566 392", 6, BLOOD),
    )
  );
};

const sweptShadows = () => {
  const sweeper = inPose("standing", {
    at: [196, 244],
    size: 0.98,
    skin: COAL,
    light: HIDE,
    pelt: CREAM,
    hair: "bun",
    arms: [
      [
        [36, -52],
        [88, -40],
      ],
      [
        [30, -40],
        [66, -4],
      ],
    ],
  });
  const column = (x) =>
    patch(
      `M${x - 22} 34H${x + 22}L${x + 18} 330H${x - 18}Z`,
      OCHRE,
      spray(x - 8, 160, 18, 160, CHALK, 0.95) + spray(x + 20, 200, 16, 160, HIDE, 0.8),
    ) +
    limb(
      [
        [x - 28, 24, 25],
        [x + 28, 24, 25],
      ],
      RED_OCHRE,
    ) +
    limb(
      [
        [x - 26, 334, 23],
        [x + 26, 334, 23],
      ],
      RED_OCHRE,
    );
  const shadow = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      limb(
        [
          [-44, 26, 34],
          [-14, 2, 62],
          [26, -4, 66],
          [58, 16, 40],
          [84, 4, 9],
        ],
        COAL,
      ) +
        limbs(
          [
            [
              [-34, 14, 24],
              [-52, -20, 12],
              [-44, -44, 4],
            ],
            [
              [8, -22, 30],
              [-4, -52, 14],
              [8, -80, 4],
            ],
            [
              [52, 4, 28],
              [66, -28, 12],
              [56, -52, 4],
            ],
          ],
          COAL,
        ) +
        oval(4, -4, 8, 9, BRIGHT) +
        oval(32, -6, 8, 9, BRIGHT) +
        oval(6, -2, 3, 4, COAL) +
        oval(34, -4, 3, 4, COAL),
    );
  return (
    spray(300, 160, 320, 180, "#f0c080", 0.6) +
    hand(302, 42, 0.44, 0, BLOOD) +
    farHerd([
      ["stag", 236, 56, 0.2],
      ["stag", 372, 56, 0.2, -1],
    ]) +
    pigment(
      patch(
        "M-10 336C150 330 440 332 610 338V420H-10Z",
        BLOOD,
        spray(300, 344, 300, 30, RUST, 0.8),
      ) +
        column(66) +
        column(440) +
        column(560) +
        sweeper.paint +
        limb(
          [
            [222, 150, 11],
            [274, 212, 11],
            [340, 306, 12],
          ],
          HIDE,
        ) +
        patch(
          "M330 288 356 276C392 304 420 344 436 392 396 402 340 398 306 392 316 352 322 316 330 288Z",
          STRAW,
          spray(344, 306, 30, 40, CHALK, 1) + spray(400, 392, 70, 24, CLAY, 0.9),
        ) +
        limb(
          [
            [326, 298, 13],
            [362, 282, 13],
          ],
          BLOOD,
        ),
    ) +
    softly(
      [
        [
          [424, 372, 30],
          [470, 356, 40],
          [520, 366, 30],
        ],
      ],
      CREAM,
      14,
    ) +
    pigment(shadow(520, 300, 0.92) + shadow(556, 222, 0.6) + shadow(494, 232, 0.44)) +
    fineLines(
      sweeper.lines +
        strokes(
          [
            [340, 314, -14, 74],
            [350, 312, -2, 82],
            [362, 310, 14, 80],
            [374, 312, 26, 74],
            [384, 320, 34, 64],
          ],
          4,
          HIDE,
        ) +
        dots(
          [
            [448, 340],
            [470, 326],
            [456, 306],
            [490, 344],
            [476, 384],
            [510, 386],
            [540, 380],
            [436, 326],
          ],
          4.6,
          CREAM,
        ) +
        stroke("M10 372H150M40 396H280M220 366H296", 5, HIDE),
    )
  );
};

export const TECHS = {
  Priesthood: { seed: 401, draw: shrineBearers },
  Incense: { seed: 402, draw: swingingBurner },
  "Cleansing Space": { seed: 403, draw: sweptShadows },
};
