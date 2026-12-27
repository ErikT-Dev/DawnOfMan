import { face } from "../figures.mjs";
import { fur, tufts } from "../fur.mjs";
import { dots, fill, fineLines, hand, pigment, shaded, spray, stroke, strokes } from "../paint.mjs";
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
import { bandsOn, bulk, farHerd, fist, mirrored, patch } from "../patches.mjs";
import { around, limb, limbs, within } from "../shapes.mjs";

const fringedTunic = () => {
  const sleeve = mirrored([
    [206, 96, 96],
    [140, 150, 84],
    [78, 212, 72],
  ]);
  const cuffs = Array.from({ length: 6 }, (unused, k) => [34 + k * 11, 214 + k * 9, -14, 34]);
  return (
    spray(300, 210, 320, 190, "#e8b880", 0.45) +
    hand(50, 60, 0.56, -10, BLOOD) +
    hand(552, 340, 0.56, 10, BLOOD) +
    farHerd([
      ["stag", 60, 338, 0.24],
      ["stag", 118, 352, 0.18],
    ]) +
    pigment(
      strokes(
        Array.from({ length: 20 }, (unused, k) => [166 + k * 14, 350, k % 2 ? 2 : -2, 40]),
        8,
        OCHRE,
      ) +
        strokes([...cuffs, ...cuffs.map(([x, y, dx, dy]) => [600 - x, y, -dx, dy])], 8, OCHRE) +
        bulk(sleeve, BONE, { light: CREAM, shade: CLAY }) +
        patch(
          "M176 62C220 40 256 38 268 40 280 84 320 84 332 40 344 38 380 40 424 62 436 130 432 190 436 240L448 356C350 370 250 370 152 356L164 240C168 190 164 130 176 62Z",
          CREAM,
          spray(300, 370, 190, 60, CLAY, 0.75) +
            spray(170, 220, 30, 120, CLAY, 0.6) +
            spray(430, 220, 30, 120, CLAY, 0.6),
        ) +
        fill("M254 36C272 100 328 100 346 36 316 28 284 28 254 36Z", SOOT) +
        patch(
          "M162 236C250 248 350 248 438 236L442 272C350 284 250 284 158 272Z",
          RED_OCHRE,
          spray(300, 240, 150, 16, RUST, 0.7),
        ) +
        limbs(
          [
            [
              [300, 262, 26],
              [282, 300, 16],
              [270, 344, 12],
            ],
            [
              [300, 262, 26],
              [318, 300, 16],
              [334, 338, 12],
            ],
          ],
          BLOOD,
        ),
    ) +
    fineLines(
      stroke(
        "M176 316 196 296 216 316 236 296 256 316M348 316 368 296 388 316 408 296 428 316",
        8,
        SOOT,
      ) +
        dots(around(13, 300, 46, 66, 74, 0.2, Math.PI - 0.1), 7, RED_OCHRE) +
        dots(around(13, 300, 46, 86, 98, 0.25, Math.PI - 0.15), 4.6, SOOT) +
        bandsOn(
          [
            [112, 180, 0.75, 34],
            [126, 164, 0.75, 34],
            [488, 180, 2.39, 34],
            [474, 164, 2.39, 34],
          ],
          8,
          RED_OCHRE,
        ) +
        stroke(
          "M180 254 200 264 220 254 240 264 260 254M340 254 360 264 380 254 400 264 420 254",
          5,
          CREAM,
        ) +
        strokes(
          [
            [290, 170, 20, 0],
            [290, 190, 20, 0],
            [290, 210, 20, 0],
          ],
          7,
          SOOT,
        ),
    )
  );
};

const wolfHood = () => {
  const { paint, lines } = face({
    at: [306, 214],
    size: 1.75,
    isFront: true,
    skin: "#8c3a1c",
    light: "#e08a50",
    mark: "#f8f0dc",
  });
  return (
    spray(300, 220, 280, 210, "#8c6a4c", 0.7) +
    pigment(
      shaded(
        fill(
          "M190 176C120 220 70 300 52 420H560C544 300 494 220 420 176 400 250 380 296 306 300 230 296 210 250 190 176Z",
          "#3a2418",
        ),
        spray(150, 330, 80, 130, "#8a6a50", 0.8) + spray(470, 330, 80, 130, "#8a6a50", 0.8),
      ) +
        paint +
        shaded(
          fill(
            "M186 236C164 190 164 142 186 110L160 22C192 30 222 50 240 74 276 60 336 60 372 74 390 50 420 30 452 22L426 110C448 142 448 190 426 236 410 220 396 200 390 176 372 156 352 160 338 178L322 196H290L274 178C260 160 240 156 222 176 216 200 202 220 186 236Z",
            "#5c4230",
          ),
          spray(306, 110, 50, 70, "#d8c49c", 0.85) +
            spray(190, 180, 30, 60, "#b08c68", 0.7) +
            spray(424, 180, 30, 60, "#b08c68", 0.7),
        ) +
        fill("M176 40 208 66 194 92ZM436 40 404 66 418 92Z", "#17100c") +
        fill("M284 180H328C330 196 318 206 306 206S282 196 284 180Z", COAL) +
        fill("M236 126 272 140 244 146ZM376 126 340 140 368 146Z", "#d8a04c") +
        limbs(
          [
            [
              [190, 250, 38],
              [230, 316, 36],
              [284, 350, 26],
            ],
            [
              [422, 250, 38],
              [382, 316, 36],
              [328, 350, 26],
            ],
          ],
          "#7c5a42",
        ) +
        limbs(
          [
            [
              [276, 348, 16],
              [268, 372, 7],
            ],
            [
              [336, 348, 16],
              [344, 372, 7],
            ],
          ],
          COAL,
        ),
    ) +
    fineLines(
      lines +
        dots(
          [
            [256, 141],
            [356, 141],
          ],
          4.4,
          COAL,
        ) +
        strokes(
          [234, 246, 366, 378].map((x) => [x, 174, 0, 17]),
          6,
          "#fffaf0",
        ) +
        strokes(tufts(3, 60, 80, 270, 130, 110, -5, 17), 3.4, "#17100c") +
        strokes(tufts(8, 60, 410, 270, 120, 110, 5, 17), 3.4, "#17100c") +
        strokes(tufts(13, 40, 80, 280, 130, 110, -5, 17), 3, "#d8c49c") +
        strokes(tufts(18, 40, 410, 280, 120, 110, 5, 17), 3, "#d8c49c") +
        strokes(tufts(23, 26, 226, 78, 160, 26, 0, 14), 3, "#17100c") +
        dots(
          tufts(29, 46, 8, 8, 584, 250, 0, 0).filter(([x]) => x < 140 || x > 470),
          5.4,
          "#fffaf0",
        ) +
        stroke("M470 262C496 250 510 268 534 254M476 244C494 236 506 246 520 236", 5, "#fffaf0"),
    )
  );
};

const peeledDeer = () => {
  const legs = mirrored([
    [196, 44, 18],
    [228, 116, 30],
    [274, 176, 66],
  ]);
  const body = [
    ...legs,
    [
      [300, 150, 108],
      [300, 220, 124],
      [300, 280, 110],
    ],
  ];
  const flayer = fist({
    at: [482, 196],
    size: 0.86,
    turn: 6,
    flip: -1,
    skin: COAL,
    light: EARTH,
    shade: COAL,
  });
  const flank =
    "M168 214C220 246 380 246 432 214 452 240 432 268 404 278 398 316 366 336 346 346H254C234 336 202 316 196 278 168 268 148 240 168 214Z";
  const headAndLegs = [
    ...mirrored([
      [212, 280, 34],
      [176, 322, 20],
      [164, 372, 13],
    ]),
    [
      [300, 326, 84],
      [300, 366, 56],
      [300, 396, 36],
    ],
    ...mirrored([
      [270, 338, 20],
      [240, 330, 16],
      [218, 336, 6],
    ]),
  ];
  return (
    spray(300, 200, 300, 200, "#c2662f", 0.5) +
    hand(56, 336, 0.6, -10, STRAW) +
    farHerd(
      [
        ["stag", 70, 130, 0.24],
        ["stag", 118, 146, 0.18],
      ],
      CLAY,
      0.6,
    ) +
    pigment(
      limb(
        [
          [-10, 36, 24],
          [300, 28, 22],
          [610, 38, 24],
        ],
        HIDE,
      ) +
        bulk(body, CREAM, { light: CHALK, shade: CLAY }) +
        limbs(
          mirrored([
            [192, 26, 20],
            [198, 52, 16],
          ]),
          COAL,
        ) +
        limbs(
          mirrored([
            [262, 366, 11],
            [220, 380, 10],
            [190, 404, 6],
          ]),
          CHALK,
        ) +
        bulk(headAndLegs, OCHRE, { light: STRAW, shade: HIDE }) +
        patch(
          flank,
          OCHRE,
          spray(300, 224, 170, 26, CREAM, 0.95) + spray(300, 350, 110, 50, HIDE, 0.8),
        ) +
        limbs(
          mirrored([
            [164, 372, 13],
            [162, 386, 12],
          ]),
          COAL,
        ) +
        fill("M462 214 350 196C330 206 326 220 328 232 366 246 420 248 466 240Z", "#b8a890") +
        fill("M328 232C366 246 420 248 466 240L464 230C420 236 370 234 330 224Z", CHALK) +
        flayer.paint,
    ) +
    fineLines(
      flayer.lines +
        stroke(
          "M256 128Q300 146 344 128M250 154Q300 174 350 154M248 180Q300 200 352 180M250 206Q300 224 350 206",
          7,
          RED_OCHRE,
        ) +
        stroke("M232 104 256 146M368 104 344 146", 5, RUST) +
        within(fill(flank, COAL), fur(4, 40, 180, 250, 240, 80, 0, 18, 3.6, [SOOT, HIDE])) +
        dots(
          [
            [278, 346],
            [322, 346],
          ],
          6,
          COAL,
        ) +
        dots(
          [
            [372, 262],
            [378, 280],
            [370, 300],
            [384, 316],
          ],
          5,
          BLOOD,
        ) +
        stroke("M184 60 208 64M392 64 416 60", 7, CHALK),
    )
  );
};

export const TECHS = {
  Clothing: { seed: 142, draw: fringedTunic },
  "Wearing Furs": { seed: 143, draw: wolfHood },
  Skinning: { seed: 144, draw: peeledDeer },
};
