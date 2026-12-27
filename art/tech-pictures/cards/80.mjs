import { openHand } from "../figures.mjs";
import { dots, fineLines, hand, oval, pigment, shaded, spray, stroke, strokes } from "../paint.mjs";
import { BLOOD, CHALK, CLAY, COAL, CREAM, HIDE, OCHRE, RUST, SOOT, STRAW } from "../palette.mjs";
import { bandsOn, bulk, farHerd, grass, patch } from "../patches.mjs";
import { limb, limbs } from "../shapes.mjs";

const sevenCoils = () => {
  const copper = { light: STRAW, shade: BLOOD };
  const arm = openHand({
    at: [300, 254],
    size: 1.14,
    turn: 180,
    skin: COAL,
    light: HIDE,
    long: 250,
  });
  const coil = (k) => [
    [246 + k * 2, 10 + k * 32, 16],
    [270 + k, 24 + k * 32, 22],
    [300, 29 + k * 32, 24],
    [330 - k, 24 + k * 32, 22],
    [354 - k * 2, 10 + k * 32, 16],
  ];
  const curl = (x, y, flip) =>
    [
      [0, 0, 15],
      [26 * flip, -22, 15],
      [54 * flip, -8, 15],
      [50 * flip, 24, 14],
      [24 * flip, 22, 12],
      [28 * flip, 4, 8],
    ].map(([dx, dy, w]) => [x + dx, y + dy, w]);
  const pin = (x) => [
    [
      [x, 92, 15],
      [x + 3, 220, 14],
      [x, 372, 5],
    ],
  ];
  return (
    spray(300, 200, 330, 220, "#a84c30", 0.6) +
    hand(44, 372, 0.5, -10, OCHRE) +
    hand(556, 372, 0.5, 10, OCHRE) +
    pigment(
      patch(
        "M184-10H418C430 60 414 130 424 200 430 260 420 300 426 344L398 332 374 352 348 334 322 354 300 336 274 354 250 334 224 352 200 334 176 344C182 280 170 220 178 150 184 90 176 40 184-10Z",
        CREAM,
        spray(190, 200, 40, 230, CLAY, 0.7) + spray(416, 200, 40, 230, CLAY, 0.7),
      ) +
        arm.paint +
        bulk([curl(352, 34, 1)], RUST, copper) +
        bulk([curl(258, 204, -1)], RUST, copper) +
        Array.from({ length: 7 }, (unused, k) => bulk([coil(k)], RUST, copper)).join("") +
        [92, 508]
          .map(
            (x) =>
              bulk(pin(x), CLAY, copper) +
              shaded(
                oval(x, 76, 40, 39, CLAY),
                spray(x - 10, 60, 30, 28, STRAW, 0.95) + spray(x + 14, 104, 34, 20, HIDE, 0.8),
              ),
          )
          .join(""),
    ) +
    fineLines(
      arm.lines +
        Array.from({ length: 7 }, (unused, k) =>
          stroke(`M274 ${20 + k * 32}Q300 ${28 + k * 32} 326 ${20 + k * 32}`, 5, CHALK),
        ).join("") +
        [92, 508]
          .map(
            (x) =>
              stroke(
                `M${x} 78C${x + 12} 70 ${x + 14} 92 ${x - 2} 94 ${x - 24} 92 ${x - 22} 58 ${x + 2} 54 ${x + 32} 52 ${x + 32} 100 ${x + 4} 106`,
                6,
                BLOOD,
              ) +
              bandsOn(
                [
                  [x, 130, 0, 9],
                  [x, 146, 0, 9],
                  [x, 162, 0, 9],
                ],
                5,
                CREAM,
              ),
          )
          .join("") +
        dots(
          [
            [156, 60],
            [150, 100],
            [152, 140],
            [152, 300],
            [448, 100],
            [446, 260],
            [450, 300],
            [450, 340],
          ],
          6,
          OCHRE,
        ),
    )
  );
};

const daggerAndSpearhead = () => {
  const blade = "M116 154C150 146 190 146 222 154 216 240 194 320 170 392 144 320 122 240 116 154Z";
  const leaf =
    "M438 14C484 60 528 118 522 182 516 226 480 246 438 250 396 246 360 226 354 182 348 118 392 60 438 14Z";
  return (
    spray(300, 200, 320, 210, "#f8e4a8", 0.55) +
    hand(44, 64, 0.54, -10, BLOOD) +
    farHerd([
      ["stag", 290, 76, 0.26],
      ["stag", 566, 60, 0.18, -1],
    ]) +
    pigment(
      patch(
        blade,
        RUST,
        spray(142, 220, 26, 150, STRAW, 0.9) + spray(214, 260, 40, 170, BLOOD, 0.9),
      ) +
        limb(
          [
            [169, 126, 38],
            [168, 80, 32],
            [170, 36, 36],
          ],
          COAL,
        ) +
        limb(
          [
            [130, 26, 24],
            [170, 20, 28],
            [210, 26, 24],
          ],
          CREAM,
        ) +
        limb(
          [
            [104, 144, 32],
            [169, 134, 40],
            [234, 144, 32],
          ],
          SOOT,
        ) +
        limb(
          [
            [438, 262, 34],
            [440, 330, 36],
            [436, 420, 36],
          ],
          COAL,
        ) +
        patch("M414 234H462L470 292H406Z", RUST, spray(424, 260, 16, 30, STRAW, 0.8)) +
        patch(
          leaf,
          RUST,
          spray(398, 140, 34, 100, STRAW, 0.95) + spray(500, 190, 50, 110, BLOOD, 0.95),
        ) +
        patch(
          "M250 262C284 254 322 256 350 264 356 310 352 360 348 396 314 402 282 402 252 396 246 350 244 306 250 262Z",
          "#8d8073",
          spray(270, 280, 50, 40, CHALK, 0.7) + spray(320, 396, 70, 40, SOOT, 0.8),
        ) +
        patch(
          "M300 278C316 306 322 330 312 352L310 384H290L288 352C278 330 284 306 300 278Z",
          COAL,
        ),
    ) +
    fineLines(
      stroke("M169 170V360", 7, BLOOD) +
        stroke("M438 40V226", 8, BLOOD) +
        dots(
          [
            [122, 142],
            [169, 136],
            [216, 142],
            [438, 270],
          ],
          8,
          STRAW,
        ) +
        bandsOn(
          [
            [168, 66, 0.12, 14],
            [168, 82, 0.12, 14],
            [168, 98, 0.12, 14],
            [439, 316, 0.12, 16],
            [439, 334, 0.12, 16],
            [439, 352, 0.12, 16],
          ],
          7,
          CREAM,
        ) +
        stroke("M404 110C396 130 390 150 390 170M142 180C144 220 150 260 156 290", 6, CHALK) +
        dots(
          [
            [56, 190],
            [56, 216],
            [56, 242],
            [556, 270],
            [556, 296],
            [556, 322],
          ],
          6,
          BLOOD,
        ) +
        grass(4, 406, SOOT),
    )
  );
};

const standingTools = () => {
  const copper = (area) =>
    spray(area[0] - 16, area[1], 20, 130, STRAW, 0.9) +
    spray(area[0] + 34, area[1] + 40, 30, 150, BLOOD, 0.95);
  const teeth = Array.from(
    { length: 11 },
    (unused, k) => `L352 ${54 + k * 18} 330 ${62 + k * 18}`,
  ).join("");
  return (
    spray(300, 200, 320, 200, "#a86a3e", 0.7) +
    hand(48, 70, 0.56, -10, OCHRE) +
    farHerd(
      [
        ["stag", 206, 70, 0.24],
        ["bison", 400, 40, 0.34, -1],
      ],
      CLAY,
      0.55,
    ) +
    pigment(
      patch(
        "M-10 336C160 326 420 342 610 332V384C420 392 180 378-10 386Z",
        OCHRE,
        spray(200, 334, 260, 18, STRAW, 0.9) + spray(330, 390, 330, 24, HIDE, 0.9),
      ) +
        limbs(
          [
            [
              [80, 386, 40],
              [84, 424, 40],
            ],
            [
              [520, 386, 40],
              [516, 424, 40],
            ],
          ],
          HIDE,
        ) +
        patch("M84 40C104 32 134 32 156 40L144 72 140 220H100L96 72Z", RUST, copper([118, 120])) +
        bulk(
          [
            [
              [120, 216, 44],
              [120, 270, 46],
              [120, 326, 40],
            ],
          ],
          CREAM,
          { light: CHALK, shade: CLAY },
        ) +
        patch(`M268 30 330 40${teeth}L330 262 264 262Z`, RUST, copper([296, 130])) +
        bulk(
          [
            [
              [298, 256, 58],
              [296, 300, 56],
              [300, 328, 46],
            ],
          ],
          CREAM,
          { light: CHALK, shade: CLAY },
        ) +
        patch(
          "M396 66C440 30 520 30 560 66 532 96 514 120 508 160L514 342H444L450 160C444 120 426 96 396 66Z",
          RUST,
          copper([474, 190]) + spray(478, 50, 90, 22, CHALK, 0.9),
        ),
    ) +
    fineLines(
      bandsOn(
        [
          [120, 246, 0.05, 18],
          [120, 264, 0.05, 18],
          [297, 282, 0.05, 23],
          [297, 300, 0.05, 23],
        ],
        7,
        BLOOD,
      ) +
        stroke("M412 70C450 50 508 50 544 70", 6, BLOOD) +
        dots(
          [
            [478, 120],
            [478, 146],
          ],
          6,
          CREAM,
        ) +
        stroke(
          "M196 318C184 304 206 292 212 308 214 322 194 326 188 314M390 318C378 304 400 292 406 308 408 322 388 326 382 314",
          6,
          STRAW,
        ) +
        dots(
          [
            [180, 330],
            [222, 330],
            [240, 322],
            [366, 330],
            [420, 328],
            [560, 326],
            [40, 330],
            [60, 324],
          ],
          6,
          STRAW,
        ) +
        strokes(
          [
            [30, 356, 90, 2],
            [170, 360, 120, 4],
            [350, 362, 90, -2],
            [480, 358, 90, 0],
          ],
          5,
          HIDE,
        ),
    )
  );
};

export const TECHS = {
  "Copper Jewelry": { seed: 235, draw: sevenCoils },
  "Copper Weapons": { seed: 236, draw: daggerAndSpearhead },
  "Copper Tools": { seed: 237, draw: standingTools },
};
