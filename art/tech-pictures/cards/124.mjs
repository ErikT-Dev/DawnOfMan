import { blaze } from "../fire_and_stones.mjs";
import {
  H,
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
  BONE,
  BRIGHT,
  CHALK,
  CLAY,
  COAL,
  CREAM,
  HIDE,
  OCHRE,
  RUST,
  SOOT,
  STRAW,
} from "../palette.mjs";
import { bulk, farHerd, grass, patch, ripples } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { around, limb, limbs, placed } from "../shapes.mjs";

const archesOverTheValley = () => {
  const arch = (x, y, half, tall) =>
    `M${x - half} ${y}V${y - tall + half}C${x - half} ${y - tall - half * 0.3} ${x + half} ${y - tall - half * 0.3} ${x + half} ${y - tall + half}V${y}Z`;
  const holes =
    [66, 206, 346].map((x) => arch(x, 372, 48, 158)).join("") +
    [32, 102, 172, 242, 312, 382].map((x) => arch(x, 168, 23, 70)).join("");
  const mason = inPose("standing", {
    at: [556, 292],
    size: 0.62,
    look: -1,
    skin: COAL,
    light: HIDE,
    pelt: OCHRE,
    hair: "bun",
    arms: [
      [
        [30, -50],
        [62, -30],
      ],
      [
        [34, -40],
        [64, -18],
      ],
    ],
  });
  return (
    spray(300, 220, 330, 190, "#f0c080", 0.6) +
    hand(560, 44, 0.52, 8, BLOOD) +
    farHerd([
      ["stag", 206, 290, 0.2],
      ["bison", 66, 318, 0.42],
    ]) +
    pigment(
      patch(
        "M-10 336C60 316 110 340 200 330S360 316 430 336 560 330 610 336V420H-10Z",
        HIDE,
        spray(300, 330, 320, 26, CLAY, 0.8),
      ) +
        shaded(
          fill(`M-10 58H424V376H-10Z${holes}`, CREAM, 'fill-rule="evenodd"'),
          spray(120, 90, 220, 70, CHALK, 1) + spray(300, 380, 330, 90, CLAY, 0.9),
        ) +
        limb(
          [
            [-10, 182, 17],
            [430, 182, 17],
          ],
          CLAY,
        ) +
        limb(
          [
            [-10, 56, 26],
            [440, 56, 26],
          ],
          HIDE,
        ) +
        patch(
          "M-10 36H420C466 36 482 62 480 100V346H436V110C436 78 430 66 410 64H-10Z",
          CHALK,
          spray(300, 60, 300, 12, CLAY, 0.5) + spray(476, 220, 16, 140, CLAY, 0.7),
        ) +
        patch("M392 336H532L518 398H406Z", BLOOD, spray(430, 346, 70, 30, RUST, 1)) +
        shaded(oval(462, 338, 72, 17, CHALK), spray(480, 346, 50, 8, CLAY, 0.8)) +
        mason.paint,
    ) +
    fineLines(
      mason.lines +
        ripples(
          [
            [10, 50, 5],
            [180, 49, 5],
            [340, 50, 2],
          ],
          5,
          CLAY,
        ) +
        stroke("M450 120Q446 220 452 320M466 110Q470 220 464 324", 5, CLAY) +
        dots(
          [
            [20, 206],
            [136, 210],
            [276, 206],
            [400, 212],
            [136, 260],
            [276, 270],
            [404, 270],
            [136, 330],
            [276, 326],
          ],
          5,
          CLAY,
        ) +
        stroke("M414 370 430 356 446 370 462 356 478 370 494 356 510 370", 5, OCHRE) +
        dots(
          [
            [430, 312],
            [492, 308],
            [504, 322],
            [418, 322],
          ],
          5,
          CHALK,
        ) +
        grass(5, 392, OCHRE),
    )
  );
};

const jarsUnderTheVault = () => {
  const jarAt = (x, y, size, colour, light) =>
    placed(
      x,
      y,
      size,
      0,
      patch(
        "M-34-104H34L28-78C84-56 104-10 96 44 88 84 60 100 40 104H-40C-60 100-88 84-96 44-104-10-84-56-28-78Z",
        colour,
        spray(-36, -30, 70, 70, light, 1) + spray(40, 96, 110, 70, COAL, 0.8),
      ) +
        bulk(
          [
            [
              [-34, -104, 19],
              [0, -110, 24],
              [34, -104, 19],
            ],
          ],
          CREAM,
          { light: CHALK, shade: CLAY },
        ),
    );
  return (
    spray(300, 120, 320, 180, "#a4683a", 0.5) +
    pigment(
      patch(
        "M20 420V240C20 96 140 10 292 10S566 96 566 240V420Z",
        HIDE,
        spray(290, 40, 260, 80, CLAY, 1),
      ) +
        patch(
          "M58 420V250C58 122 160 48 292 48S528 122 528 250V420Z",
          COAL,
          spray(292, 150, 200, 130, BRIGHT, 0.9),
        ) +
        [
          [430, 380, 200],
          [448, 344, 190],
          [466, 308, 180],
          [484, 272, 170],
        ]
          .map(([x, y, w], k) =>
            patch(
              `M${x} ${y - 22}H${x + w}V${y + 40}H${x}Z`,
              k % 2 === 0 ? BONE : CREAM,
              spray(x + 40, y - 18, 100, 14, CHALK, 1) + spray(x + 60, y + 20, 120, 14, HIDE, 0.9),
            ),
          )
          .join("") +
        jarAt(206, 262, 0.62, HIDE, CLAY) +
        jarAt(362, 262, 0.62, HIDE, CLAY) +
        jarAt(108, 316, 0.86, RUST, STRAW) +
        jarAt(420, 322, 0.84, RUST, STRAW) +
        jarAt(268, 320, 0.98, OCHRE, CHALK) +
        patch("M-10 392C120 384 420 384 610 394V420H-10Z", SOOT) +
        patch("M262 122H322C318 140 306 146 292 146S266 140 262 122Z", CREAM),
    ) +
    blaze(292, 122, 0.42) +
    fineLines(
      stroke("M282 48 266 122M302 48 318 122", 4, CLAY) +
        strokes(
          around(13, 292, 240, 252, 210, Math.PI * 1.04, Math.PI * 2).map(([x, y]) => [
            x,
            y,
            (x - 292) * 0.07,
            (y - 240) * 0.07,
          ]),
          6,
          SOOT,
        ) +
        stroke("M36 316Q108 336 180 316M350 322Q420 342 490 322", 6, CREAM) +
        stroke(
          "M178 322 200 338 222 324 244 342 266 328 288 342 310 326 332 338 358 322",
          7,
          BLOOD,
        ) +
        dots(
          [
            [214, 290],
            [240, 294],
            [268, 296],
            [296, 294],
            [322, 290],
          ],
          5,
          BLOOD,
        ) +
        dots(
          [
            [40, 402],
            [160, 398],
            [360, 402],
            [500, 400],
          ],
          5,
          CLAY,
        ) +
        dots(
          [
            [36, 40],
            [60, 30],
            [44, 66],
            [546, 36],
            [566, 62],
          ],
          5,
          OCHRE,
        ),
    )
  );
};

const jarBesideGrapes = () => {
  const berries = [
    [-72, 0],
    [-36, -6],
    [0, 0],
    [36, -6],
    [72, 0],
    [-54, 30],
    [-18, 28],
    [18, 30],
    [54, 28],
    [-38, 60],
    [0, 60],
    [36, 60],
    [-20, 92],
    [18, 92],
    [0, 124],
  ];
  const leaf = (x, y, size, turn, colour) =>
    placed(
      x,
      y,
      size,
      turn,
      patch(
        "M0 44C-14 30-34 40-50 28-40 14-56-2-60-18-40-16-34-34-26-50-14-40-6-44 0-60 6-44 14-40 26-50 34-34 40-16 60-18 56-2 40 14 50 28 34 40 14 30 0 44Z",
        colour,
        spray(-14, -14, 40, 36, STRAW, 0.8),
      ) + stroke("M0 40V-34M0 12-30-12M0 12 30-12", 5, HIDE),
    );
  const drinker = inPose("sitting", {
    at: [540, 336],
    size: 0.56,
    look: -1,
    skin: COAL,
    light: HIDE,
    pelt: OCHRE,
    hair: "bun",
    arms: [
      [
        [34, -58],
        [52, -104],
      ],
      [
        [44, -50],
        [62, -96],
      ],
    ],
  });
  return (
    spray(180, 200, 240, 200, "#c2562f", 0.6) +
    hand(46, 48, 0.52, -10, OCHRE) +
    pigment(
      patch("M-10 384C150 376 440 378 610 386V420H-10Z", SOOT) +
        bulk(
          [
            [
              [270, 18, 15],
              [380, 34, 19],
              [480, 22, 17],
              [610, 40, 15],
            ],
          ],
          HIDE,
          { light: CLAY, shade: SOOT },
        ) +
        limb(
          [
            [404, 34, 13],
            [400, 100, 11],
          ],
          HIDE,
        ) +
        leaf(498, 88, 1.1, 14, BRIGHT) +
        leaf(310, 74, 0.94, -16, OCHRE) +
        berries
          .map(([x, y], k) =>
            shaded(
              oval(398 + x * 1.12, 120 + y * 1.2, 27, 26, k % 3 === 1 ? SOOT : COAL),
              spray(390 + x * 1.12, 110 + y * 1.2, 17, 15, k % 3 === 1 ? RUST : "#8d8073", 1),
            ),
          )
          .join("") +
        limbs(
          [
            [
              [132, 84, 17],
              [84, 92, 17],
              [78, 146, 17],
              [104, 178, 15],
            ],
            [
              [208, 84, 17],
              [256, 92, 17],
              [262, 146, 17],
              [236, 178, 15],
            ],
          ],
          CREAM,
        ) +
        patch(
          "M130 48H210L200 116C262 148 270 210 250 264 234 318 204 356 194 392H146C136 356 106 318 90 264 70 210 78 148 140 116Z",
          CREAM,
          spray(130, 180, 60, 110, CHALK, 1) + spray(240, 280, 60, 140, CLAY, 1),
        ) +
        bulk(
          [
            [
              [124, 48, 18],
              [170, 42, 22],
              [216, 48, 18],
            ],
          ],
          CLAY,
          { light: STRAW, shade: HIDE },
        ) +
        drinker.paint +
        patch(
          "M478 256H518C520 274 512 284 502 286V298H494V286C484 284 476 274 478 256Z",
          BRIGHT,
          spray(488, 262, 14, 14, CHALK, 1),
        ),
    ) +
    fineLines(
      drinker.lines +
        stroke("M84 200Q170 216 256 200M94 278Q170 294 246 278", 8, BLOOD) +
        dots(
          Array.from({ length: 6 }, (unused, k) => [105 + k * 26, 226 - Math.abs(k - 2.5)]),
          7,
          COAL,
        ) +
        dots(
          Array.from({ length: 5 }, (unused, k) => [118 + k * 26, 244]),
          7,
          COAL,
        ) +
        dots(
          [
            [132, 260],
            [158, 262],
            [184, 262],
            [210, 260],
          ],
          6,
          COAL,
        ) +
        stroke("M560 40q20 10 10 26t10 22", 4, HIDE) +
        dots(
          [
            [300, 394],
            [340, 398],
            [400, 394],
            [450, 398],
            [60, 396],
          ],
          6,
          CLAY,
        ),
    )
  );
};

export const TECHS = {
  "Water System": { seed: 371, draw: archesOverTheValley },
  Cellars: { seed: 372, draw: jarsUnderTheVault },
  Wine: { seed: 373, draw: jarBesideGrapes },
};
