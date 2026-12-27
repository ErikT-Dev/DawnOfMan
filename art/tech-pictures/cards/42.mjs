import { person } from "../figures.mjs";
import { blaze, flame, stone } from "../fire_and_stones.mjs";
import { fur, tufts } from "../fur.mjs";
import { dots, fill, fineLines, hand, oval, pigment, shaded, spray, stroke } from "../paint.mjs";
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
import { farHerd, grass, patch } from "../patches.mjs";
import { limb, limbs, placed, within } from "../shapes.mjs";
import { coals } from "../workshop_parts.mjs";

const glowingPoint = () => {
  const coals = [
    [250, 372, 44],
    [330, 352, 40],
    [410, 340, 46],
    [494, 356, 44],
    [560, 378, 40],
    [290, 398, 40],
    [376, 388, 48],
    [462, 392, 46],
    [530, 402, 40],
    [200, 396, 34],
  ];
  const shaft = [
    [-10, 30, 38],
    [180, 156, 36],
    [330, 256, 30],
  ];
  const tip =
    fill("M312 222 334 276 476 370 500 366 486 344 342 228Z", "#17100c") +
    fill("M424 296 406 318 478 366 496 364 484 346Z", RUST) +
    fill("M456 322 444 340 480 364 496 364 484 346Z", STRAW);
  const small = (x, y) =>
    limb(
      [
        [x, y, 15],
        [x, y + 74, 14],
      ],
      OCHRE,
    ) + fill(`M${x - 8} ${y + 4}L${x} ${y - 46}L${x + 8} ${y + 4}Z`, "#17100c");
  return (
    spray(410, 320, 270, 170, "#d8904c", 0.8) +
    spray(120, 100, 200, 130, "#d8a060", 0.35) +
    hand(54, 330, 0.6, -10, "#d8a060") +
    hand(128, 356, 0.5, 8, "#d8a060") +
    pigment(
      fill("M150 408C190 344 300 316 410 314S590 344 610 408Z", BLOOD) +
        fill("M220 408C260 356 340 336 410 334S550 360 580 408Z", RUST) +
        coals
          .slice(0, 5)
          .map(([x, y, size], k) =>
            stone(x, y, size * 0.78, size * 0.52, k % 2 === 0 ? "#1c100c" : "#3a140c", RED_OCHRE),
          )
          .join("") +
        shaded(limb(shaft, "#e0a048"), spray(100, 90, 200, 22, "#f8dc98", 0.8)) +
        coals
          .slice(5)
          .map(([x, y, size], k) =>
            stone(x, y, size * 0.78, size * 0.5, k % 2 === 0 ? "#1c100c" : "#3a140c", RED_OCHRE),
          )
          .join("") +
        [
          [240, 350, 20],
          [360, 372, 18],
          [540, 340, 20],
          [430, 404, 18],
          [590, 396, 20],
          [160, 404, 20],
        ]
          .map(([x, y, size]) => stone(x, y, size, size * 0.7, "#2a100a", RUST))
          .join("") +
        tip +
        [360, 412, 464, 516, 568].map((x) => small(x, 74)).join("") +
        limb(
          [
            [336, 124, 8],
            [592, 124, 8],
          ],
          "#e8c890",
        ),
    ) +
    fineLines(
      stroke("M20 56 160 150M60 66 200 160M210 170 300 230", 3, "#8a5418") +
        stroke("M84 74 66 106M102 86 84 118M120 98 102 130", 6, "#8c2a17") +
        dots(
          tufts(4, 26, 280, 190, 300, 130, 0, 0).map(([x, y]) => [x, y]),
          3.6,
          STRAW,
        ) +
        `<g opacity=".75">${stroke("M400 268C384 244 416 230 400 204M446 290C430 262 464 246 446 216M492 306C476 280 508 264 492 236", 7, "#f4e4c8")}</g>`,
    )
  );
};

const boarOnSpit = () => {
  const boy = person({
    size: 0.86,
    skin: "#5a1f10",
    light: "#c2562f",
    pelt: "#17100c",
    hair: "short",
    look: -1,
    hip: [538, 312],
    chest: [540, 232],
    head: [530, 182],
    arms: [
      [
        [500, 236],
        [476, 196],
      ],
      [
        [508, 260],
        [480, 222],
      ],
    ],
    legs: [
      [
        [488, 320],
        [514, 372],
        [488, 380],
      ],
      [
        [498, 334],
        [532, 380],
        [506, 386],
      ],
    ],
  });
  const post = (x) =>
    limb(
      [
        [x, 394, 20],
        [x + 2, 260, 17],
        [x, 172, 14],
      ],
      "#3a1a10",
    ) +
    limb(
      [
        [x, 196, 13],
        [x - 20, 152, 8],
      ],
      "#3a1a10",
    ) +
    limb(
      [
        [x, 196, 13],
        [x + 20, 152, 8],
      ],
      "#3a1a10",
    );
  return (
    spray(260, 300, 300, 150, "#f0904c", 0.7) +
    spray(260, 120, 280, 110, "#e8c090", 0.6) +
    hand(50, 56, 0.56, -10, "#8c2a17") +
    pigment(
      post(44) +
        post(446) +
        limb(
          [
            [6, 176, 13],
            [250, 172, 14],
            [480, 178, 13],
          ],
          "#4a2414",
        ) +
        limb(
          [
            [478, 176, 11],
            [482, 222, 11],
          ],
          "#4a2414",
        ) +
        limbs(
          [
            [
              [150, 216, 38],
              [122, 256, 24],
              [152, 282, 14],
            ],
            [
              [186, 222, 36],
              [166, 264, 22],
              [194, 288, 13],
            ],
            [
              [326, 220, 36],
              [354, 258, 22],
              [330, 284, 13],
            ],
            [
              [296, 224, 34],
              [318, 266, 20],
              [294, 290, 12],
            ],
          ],
          "#6a2410",
        ) +
        shaded(
          fill(
            "M96 176C100 120 150 96 214 94 276 88 320 100 346 122 366 126 384 138 392 154L428 172C434 182 430 194 420 198L376 200C362 220 330 238 280 242 210 250 150 246 118 226 100 214 94 196 96 176Z",
            "#a8421c",
          ),
          spray(210, 118, 150, 34, "#f0a058", 0.95) + spray(240, 236, 160, 34, "#3a0f08", 0.9),
        ) +
        fill("M340 128 330 90 364 108 370 136Z", "#6a2410") +
        limb(
          [
            [98, 170, 9],
            [74, 150, 8],
            [84, 130, 5],
          ],
          "#6a2410",
        ) +
        oval(424, 184, 9, 13, "#3a0f08") +
        fill("M392 198 398 172 408 198Z", CREAM) +
        limb(
          [
            [424, 178, 12],
            [480, 178, 13],
          ],
          "#4a2414",
        ) +
        flame(130, 384, 0.6, "#a42a16", "#e8702a", "#f8dc88") +
        flame(200, 388, 0.76, "#a42a16", "#e8702a", "#f8dc88") +
        flame(274, 388, 0.7, "#a42a16", "#e8702a", "#f8dc88") +
        flame(346, 384, 0.58, "#a42a16", "#e8702a", "#f8dc88") +
        [90, 134, 180, 226, 272, 318, 364, 402]
          .map((x, k) =>
            stone(x, 386 + (k % 2) * 6, 26, 14, k % 2 === 0 ? "#2a1410" : "#4a1a10", "#e8602a"),
          )
          .join("") +
        boy.paint,
    ) +
    fineLines(
      boy.lines +
        dots([[372, 154]], 5, COAL) +
        stroke(
          "M150 120 164 210M186 112 200 218M222 108 236 220M258 108 272 220M294 110 308 212",
          5,
          "#5a1a0c",
        ) +
        dots(
          [
            [170, 262],
            [240, 262],
            [240, 282],
            [286, 306],
            [212, 300],
          ],
          4.6,
          "#f0a83c",
        ) +
        `<g opacity=".6">${stroke("M160 76C146 56 174 44 160 22M240 68C226 48 254 36 240 14M318 76C304 56 332 44 318 22", 6, "#6a5a50")}</g>`,
    )
  );
};

const bubblingPot = () => {
  const pole = (points, colour) => limb(points, colour);
  const pot = "M170 168C146 256 196 346 300 350S454 256 430 168C390 190 210 190 170 168Z";
  const bubble = (x, y, size) =>
    patch(
      `M${x - size} ${y}C${x - size} ${y - size * 1.3} ${x + size} ${y - size * 1.3} ${x + size} ${y} ${x + size} ${y + size * 1.2} ${x - size} ${y + size * 1.2} ${x - size} ${y}Z`,
      STRAW,
      spray(x - size * 0.3, y - size * 0.4, size, size, CHALK, 0.9),
    );
  const root = (x, y, turn, colour) =>
    placed(
      x,
      y,
      0.95,
      turn,
      fill("M-20-16C-30 6-10 22 0 46 10 22 30 6 20-16 8-26-8-26-20-16Z", colour) +
        stroke("M-6-20-16-46M0-22V-50M6-20 16-46", 7, COAL),
    );
  return (
    spray(300, 280, 320, 170, "#b8703a", 0.75) +
    farHerd(
      [
        ["stag", 128, 56, 0.24],
        ["bison", 494, 60, 0.6, -1],
      ],
      CLAY,
      0.55,
    ) +
    hand(46, 60, 0.54, -10, RUST) +
    hand(556, 62, 0.54, 10, RUST) +
    pigment(
      pole(
        [
          [306, 398, 18],
          [300, 180, 15],
          [294, 8, 12],
        ],
        HIDE,
      ) +
        blaze(232, 400, 0.84) +
        blaze(300, 406, 1.02) +
        blaze(370, 400, 0.84) +
        pole(
          [
            [108, 404, 24],
            [214, 180, 19],
            [312, 8, 15],
          ],
          OCHRE,
        ) +
        pole(
          [
            [492, 404, 24],
            [386, 180, 19],
            [286, 8, 15],
          ],
          OCHRE,
        ) +
        stroke("M300 44 192 176M300 44 408 176", 7, CREAM) +
        patch(
          pot,
          "#4a1f12",
          spray(226, 230, 80, 80, HIDE, 0.95) + spray(400, 320, 100, 80, COAL, 0.9),
        ) +
        oval(300, 170, 130, 33, SOOT) +
        oval(300, 172, 114, 24, BRIGHT) +
        bubble(232, 164, 16) +
        bubble(276, 174, 13) +
        bubble(322, 160, 18) +
        bubble(366, 172, 13) +
        bubble(296, 138, 11) +
        bubble(250, 124, 8) +
        limb(
          [
            [362, 168, 20],
            [424, 112, 13],
            [480, 58, 12],
          ],
          CREAM,
        ) +
        [
          [168, 392, 30],
          [262, 402, 24],
          [344, 402, 24],
          [432, 392, 30],
        ]
          .map(([x, y, size], k) =>
            stone(
              x,
              y,
              size,
              size * 0.62,
              k % 2 === 0 ? BLOOD : COAL,
              k % 2 === 0 ? RUST : "#7a6656",
            ),
          )
          .join("") +
        root(40, 356, -24, RED_OCHRE) +
        root(84, 350, 12, CREAM) +
        root(526, 350, -10, CREAM) +
        root(568, 358, 20, RED_OCHRE),
    ) +
    fineLines(
      within(fill(pot, COAL), fur(6, 60, 160, 200, 280, 150, 3, 17, 3.4, [COAL, CLAY])) +
        stroke("M178 200C230 224 370 224 422 200M182 214C236 238 364 238 418 214", 5, CREAM) +
        stroke("M280 34 318 42M280 46 318 54", 6, BLOOD) +
        `<g opacity=".75">${stroke("M216 114C200 88 232 74 216 44M392 104C376 80 408 64 392 34", 8, BONE)}</g>` +
        grass(5, 402, SOOT),
    )
  );
};

export const TECHS = {
  "Fire Hardening": { seed: 121, draw: glowingPoint },
  Roasting: { seed: 122, draw: boarOnSpit },
  "Cooking Food": { seed: 123, draw: bubblingPot },
};
