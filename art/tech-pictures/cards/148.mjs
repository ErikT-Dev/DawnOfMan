import { blaze } from "../fire_and_stones.mjs";
import { chance, dots, fineLines, hand, oval, pigment, spray, stroke, strokes } from "../paint.mjs";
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
import { limb, limbs, placed, within } from "../shapes.mjs";

const saltOnTheHide = () => {
  const man = inPose("standing", {
    at: [492, 236],
    size: 1.02,
    look: -1,
    skin: COAL,
    light: HIDE,
    pelt: OCHRE,
    hair: "short",
    chest: [24, -78],
    head: [48, -138],
    arms: [
      [
        [42, -20],
        [76, 6],
      ],
      [
        [84, -70],
        [140, -64],
      ],
    ],
  });
  const next = chance(29);
  const grains = Array.from({ length: 120 }, () => [60 + next() * 340, 246 + next() * 104]);
  const falling = Array.from({ length: 34 }, () => {
    const drop = next();
    return [340 - drop * 46 + (next() - 0.5) * (20 + drop * 90), 182 + drop * 80];
  });
  const pelt = patch(
    "M20 214C44 208 62 226 86 234 160 222 300 222 366 234 390 224 410 208 432 214 440 236 412 256 404 274 412 300 414 322 442 350 436 374 404 370 380 360 300 372 160 372 82 360 58 372 30 378 18 356 26 328 50 316 54 294 38 292 10 296 2 288 14 278 38 280 52 270 44 250 14 236 20 214Z",
    BLOOD,
    spray(200, 260, 180, 40, RUST, 1) + spray(240, 370, 220, 50, SOOT, 0.9),
  );
  return (
    spray(240, 160, 300, 170, "#f0c080", 0.8) +
    hand(44, 48, 0.5, -10, BLOOD) +
    farHerd([
      ["stag", 150, 68, 0.26],
      ["bison", 252, 70, 0.6],
    ]) +
    pigment(
      patch("M-10 316C150 302 440 306 610 318V420H-10Z", HIDE) +
        pelt +
        patch(
          "M206 306C216 282 256 266 290 262 330 268 366 284 372 308 330 322 250 322 206 306Z",
          CREAM,
          spray(270, 276, 60, 20, CHALK, 1) + spray(330, 312, 60, 16, CLAY, 0.6),
        ) +
        man.paint +
        placed(
          558,
          346,
          0.98,
          0,
          patch(
            "M-14-50C-24-64-30-72-24-78H26C30-72 24-64 14-50 46-40 60-8 54 34H-54C-60-8-46-40-14-50Z",
            BONE,
            spray(-18, -20, 40, 36, CHALK, 1) + spray(24, 34, 60, 26, HIDE, 0.8),
          ) +
            oval(0, -78, 24, 8, CHALK) +
            limb(
              [
                [-15, -52, 9],
                [15, -52, 9],
              ],
              BLOOD,
            ),
        ),
    ) +
    fineLines(
      man.lines +
        within(pelt, dots(grains, 4.4, CHALK)) +
        dots(falling, 4.8, CHALK) +
        dots(
          [
            [40, 396],
            [140, 394],
            [260, 398],
            [380, 396],
            [480, 398],
          ],
          5,
          OCHRE,
        ),
    )
  );
};

const barrelOfFishAndSalt = () => {
  const fish = (x, y, look, colour, light) =>
    placed(
      x,
      y,
      0.88,
      0,
      bulk(
        [
          [
            [-52, 0, 9],
            [-16, 0, 40],
            [22, 0, 40],
            [50, 2, 17],
          ],
          [
            [-48, 0, 9],
            [-68, -18, 10],
          ],
          [
            [-48, 0, 9],
            [-68, 18, 10],
          ],
        ],
        colour,
        { light, shade: SOOT },
      ) +
        stroke("M24-15Q14 0 24 15M2-10Q-6 0 2 10M-16-9Q-24 0-16 9", 4.4, CREAM) +
        oval(38, -5, 4.4, 4.4, CHALK),
      look,
    );
  const layer = (y, look, colour, light) =>
    [118, 214, 310].map((x) => fish(x + (look < 0 ? 12 : -8), y, look, colour, light)).join("");
  const packer = fist({
    at: [238, 62],
    size: 0.9,
    turn: 24,
    skin: COAL,
    light: HIDE,
    elbow: [-240, -10],
  });
  const ham = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      limb(
        [
          [0, -112, 7],
          [0, -66, 8],
        ],
        HIDE,
      ) +
        limb(
          [
            [0, -70, 17],
            [0, -44, 20],
          ],
          CREAM,
        ) +
        patch(
          "M-14-54H14C26-22 52 8 48 48 40 84-40 84-48 48-52 8-26-22-14-54Z",
          RED_OCHRE,
          spray(-16, 6, 30, 44, RUST, 1) + spray(26, 60, 44, 30, SOOT, 0.8),
        ) +
        limb(
          [
            [-38, 48, 13],
            [0, 58, 13],
            [38, 48, 13],
          ],
          CREAM,
        ),
    );
  return (
    spray(300, 160, 320, 180, "#f0dcae", 0.5) +
    hand(566, 34, 0.42, 10, BLOOD) +
    farHerd([
      ["stag", 366, 58, 0.24, -1],
      ["stag", 34, 150, 0.2],
    ]) +
    pigment(
      patch("M-10 374C150 364 440 366 610 376V420H-10Z", BLOOD) +
        patch(
          "M62 116H374C396 200 396 300 374 392H62C40 300 40 200 62 116Z",
          HIDE,
          spray(90, 220, 50, 140, CLAY, 1) + spray(376, 300, 50, 130, SOOT, 1),
        ) +
        patch(
          "M80 122H356C368 200 368 296 356 380H80C68 296 68 200 80 122Z",
          CREAM,
          spray(180, 150, 140, 40, CHALK, 1),
        ) +
        layer(168, 1, SOOT, CLAY) +
        layer(230, -1, RED_OCHRE, STRAW) +
        layer(292, 1, SOOT, CLAY) +
        layer(352, -1, RED_OCHRE, STRAW) +
        limb(
          [
            [44, 194, 15],
            [80, 196, 15],
          ],
          BRIGHT,
        ) +
        limb(
          [
            [356, 196, 15],
            [392, 194, 15],
          ],
          BRIGHT,
        ) +
        limb(
          [
            [44, 316, 15],
            [78, 318, 15],
          ],
          BRIGHT,
        ) +
        limb(
          [
            [358, 318, 15],
            [392, 316, 15],
          ],
          BRIGHT,
        ) +
        limb(
          [
            [410, 74, 15],
            [510, 64, 15],
            [610, 70, 15],
          ],
          HIDE,
        ) +
        ham(464, 186, 1) +
        ham(556, 214, 1.14) +
        packer.paint +
        patch("M196 122C206 96 230 84 256 88 282 92 296 106 300 122Z", CHALK),
    ) +
    fineLines(
      packer.lines +
        dots(
          [
            [210, 86],
            [222, 76],
            [290, 84],
            [300, 100],
            [196, 104],
            [312, 112],
            [276, 74],
          ],
          5,
          CREAM,
        ) +
        dots(
          [
            [430, 390],
            [490, 392],
            [550, 390],
            [586, 396],
            [20, 396],
          ],
          5,
          OCHRE,
        ),
    )
  );
};

const saltChamber = () => {
  const miner = inPose("standing", {
    at: [324, 270],
    size: 0.82,
    skin: COAL,
    light: HIDE,
    pelt: OCHRE,
    hair: "short",
    arms: [
      [
        [22, -100],
        [34, -150],
      ],
      [
        [40, -92],
        [56, -140],
      ],
    ],
  });
  const pillar = (x, w) =>
    patch(
      `M${x - w * 1.5} 84C${x - w * 0.8} 110 ${x - w * 0.7} 130 ${x - w * 0.7} 160V300C${x - w * 0.7} 330 ${x - w} 350 ${x - w * 1.5} 370H${x + w * 1.5}C${x + w} 350 ${x + w * 0.7} 330 ${x + w * 0.7} 300V160C${x + w * 0.7} 130 ${x + w * 0.8} 110 ${x + w * 1.5} 84Z`,
      CREAM,
      spray(x - w * 0.4, 220, w * 0.7, 150, CHALK, 1) + spray(x + w, 240, w * 0.8, 170, CLAY, 0.8),
    );
  const block = (x, y, w) =>
    patch(
      `M${x} ${y}H${x + w}V${y + 34}H${x}Z`,
      CREAM,
      spray(x + w * 0.3, y + 6, w * 0.6, 20, CHALK, 1) +
        spray(x + w, y + 34, w * 0.6, 22, CLAY, 0.8),
    );
  return (
    spray(300, 200, 320, 200, "#a4683a", 0.5) +
    hand(38, 40, 0.42, -10, OCHRE) +
    hand(562, 40, 0.42, 10, OCHRE, -1) +
    pigment(
      patch(
        "M40 384C10 240 90 50 300 40 510 50 590 240 560 384Z",
        "#a89c8c",
        spray(300, 200, 170, 150, STRAW, 0.8) + spray(300, 60, 240, 50, "#5c5149", 1),
      ) +
        limbs(
          [
            [182, 74, 116],
            [232, 58, 122],
            [284, 52, 98],
            [338, 52, 126],
            [390, 58, 104],
            [432, 80, 112],
          ].map(([x, y, end]) => [
            [x, y, 28],
            [x, (y + end) / 2, 16],
            [x, end, 4],
          ]),
          CHALK,
        ) +
        pillar(118, 28) +
        pillar(484, 28) +
        patch(
          "M20 366C150 352 450 352 582 368V420H20Z",
          CREAM,
          spray(260, 366, 200, 20, CHALK, 1) + spray(300, 414, 300, 30, HIDE, 0.8),
        ) +
        patch(
          "M392 366C384 300 398 240 424 196 440 214 452 180 466 214 462 260 470 320 468 366Z",
          CHALK,
          spray(462, 320, 40, 70, CLAY, 0.8),
        ) +
        limb(
          [
            [348, 212, 10],
            [392, 126, 10],
          ],
          HIDE,
        ) +
        limb(
          [
            [348, 128, 7],
            [390, 122, 17],
            [428, 158, 7],
          ],
          SOOT,
        ) +
        miner.paint +
        block(168, 306, 44) +
        block(154, 338, 50) +
        block(208, 338, 50) +
        limb(
          [
            [136, 378, 13],
            [262, 378, 13],
            [284, 364, 9],
          ],
          HIDE,
        ) +
        limb(
          [
            [214, 40, 5],
            [214, 150, 5],
          ],
          SOOT,
        ) +
        patch("M192 156H238C236 176 226 184 215 184S194 176 192 156Z", BLOOD) +
        blaze(215, 160, 0.36),
    ) +
    fineLines(
      miner.lines +
        strokes(
          [
            [100, 150, 36, 18],
            [100, 200, 36, 18],
            [100, 250, 36, 18],
            [466, 150, 36, 18],
            [466, 200, 36, 18],
            [466, 250, 36, 18],
          ],
          6,
          CLAY,
        ) +
        dots(
          [
            [400, 180],
            [384, 206],
            [396, 230],
            [412, 150],
            [440, 160],
            [376, 180],
            [380, 250],
          ],
          5,
          CHALK,
        ) +
        dots(
          [
            [300, 398],
            [360, 392],
            [420, 398],
            [100, 398],
            [500, 396],
            [200, 400],
          ],
          5,
          HIDE,
        ) +
        strokes(
          [
            [20, 200, 10, -26],
            [36, 140, 14, -22],
            [572, 200, -10, -26],
            [556, 140, -14, -22],
          ],
          6,
          HIDE,
        ),
    )
  );
};

export const TECHS = {
  "Salting Leather": { seed: 441, draw: saltOnTheHide },
  "Salting Food": { seed: 442, draw: barrelOfFishAndSalt },
  "Salt Mine": { seed: 443, draw: saltChamber },
};
