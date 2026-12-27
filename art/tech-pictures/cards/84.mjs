import { ground } from "../background.mjs";
import { goat } from "../beasts.mjs";
import { blaze } from "../fire_and_stones.mjs";
import {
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
  CHALK,
  CLAY,
  COAL,
  CREAM,
  EARTH,
  HIDE,
  OCHRE,
  RED_OCHRE,
  SOOT,
  STRAW,
} from "../palette.mjs";
import { bulk, farHerd, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { limb, limbs, placed, within } from "../shapes.mjs";
import { STANDING, posed } from "../small_parts.mjs";

const cutOpenHouse = () => {
  const roof = "M300 14C390 56 500 100 588 140L560 158H40L12 140C100 100 210 56 300 14Z";
  const rooms = [
    ["M66 164H286V262H66Z", OCHRE],
    ["M314 164H534V262H314Z", CLAY],
    ["M66 288H286V388H66Z", CLAY],
    ["M314 288H534V388H314Z", OCHRE],
  ];
  const sitter = (x, y, look, skin, pelt) =>
    posed({
      at: [x, y],
      size: 1.3,
      look,
      skin,
      pelt,
      chest: [6, -28],
      head: [12, -48],
      legs: [
        [
          [20, 0],
          [18, 24],
        ],
        [
          [14, 12],
          [-4, 24],
        ],
      ],
      arms: [
        [
          [24, -18],
          [42, -14],
        ],
        [
          [20, -28],
          [40, -26],
        ],
      ],
    });
  const pot = (x, colour) =>
    patch(
      `M${x - 8} 176H${x + 8}L${x + 6} 184C${x + 18} 190 ${x + 16} 208 ${x + 8} 214H${x - 8}C${x - 16} 208 ${x - 18} 190 ${x - 6} 184Z`,
      colour,
      "",
    );
  return (
    spray(300, 210, 320, 210, "#c89868", 0.6) +
    hand(48, 50, 0.52, -10, BLOOD) +
    hand(552, 50, 0.52, 10, BLOOD) +
    pigment(
      patch("M38 140H562L556 402H44Z", SOOT, spray(300, 150, 260, 30, HIDE, 0.8)) +
        patch(
          roof,
          HIDE,
          spray(300, 60, 200, 60, CLAY, 0.85) + spray(300, 160, 280, 26, COAL, 0.8),
        ) +
        patch(
          "M300 52C350 76 400 100 440 128H160C200 100 250 76 300 52Z",
          STRAW,
          spray(300, 130, 150, 30, CLAY, 0.8),
        ) +
        rooms.map(([area, colour]) => patch(area, colour, "")).join("") +
        within(
          rooms.map(([area]) => fill(area, COAL)).join(""),
          spray(180, 200, 100, 40, STRAW, 0.9) +
            spray(420, 320, 110, 40, STRAW, 0.9) +
            spray(300, 270, 280, 24, HIDE, 0.7) +
            spray(300, 392, 280, 24, HIDE, 0.7),
        ) +
        patch("M276 128C270 90 280 66 300 66S330 90 324 128Z", BLOOD, "") +
        shaded(oval(300, 84, 12, 13, CHALK), "") +
        posed({
          at: [104, 212],
          size: 1.15,
          look: 1,
          skin: BLOOD,
          pelt: COAL,
          ...STANDING,
          arms: [
            [
              [18, -34],
              [34, -36],
            ],
            [
              [16, -26],
              [34, -24],
            ],
          ],
        }) +
        limb(
          [
            [156, 222, 11],
            [272, 222, 11],
          ],
          SOOT,
        ) +
        pot(178, COAL) +
        pot(214, CREAM) +
        pot(250, BLOOD) +
        limbs(
          [
            [
              [334, 246, 22],
              [430, 248, 24],
              [516, 246, 22],
            ],
          ],
          CREAM,
        ) +
        bulk(
          [
            [
              [376, 224, 34],
              [440, 224, 42],
              [506, 228, 28],
            ],
          ],
          BLOOD,
          { light: RED_OCHRE, shade: SOOT },
        ) +
        oval(350, 222, 17, 16, HIDE) +
        fill("M332 224C330 200 364 198 368 214 354 210 344 216 340 236Z", COAL) +
        patch(
          "M84 332H152C152 356 140 370 118 370S84 356 84 332Z",
          COAL,
          spray(104, 342, 20, 16, HIDE, 0.9),
        ) +
        blaze(118, 390, 0.3) +
        sitter(214, 354, -1, COAL, CREAM) +
        limbs(
          [
            [
              [340, 300, 13],
              [342, 386, 13],
            ],
            [
              [428, 300, 13],
              [426, 386, 13],
            ],
            [
              [330, 306, 13],
              [438, 306, 13],
            ],
          ],
          HIDE,
        ) +
        patch("M352 316H416V374H352Z", CREAM, "") +
        sitter(490, 354, -1, BLOOD, COAL) +
        ground(404, EARTH),
    ) +
    fineLines(
      dots(
        [
          [295, 83],
          [305, 83],
        ],
        2.6,
        COAL,
      ) +
        stroke("M284 104H316M282 116H318", 4, CREAM) +
        stroke("M354 330H414M354 344H414M354 358H414", 6, BLOOD) +
        strokes(
          [
            [410, 208, 6, 34],
            [440, 206, 6, 36],
            [470, 208, 6, 34],
          ],
          5,
          OCHRE,
        ) +
        stroke("M104 322C98 312 112 304 106 294M130 322C124 312 138 304 132 294", 5, CREAM) +
        strokes(
          [
            [70, 128, 34, -14],
            [130, 102, 34, -14],
            [190, 76, 34, -14],
            [530, 128, -34, -14],
            [470, 102, -34, -14],
            [410, 76, -34, -14],
          ],
          6,
          STRAW,
        ) +
        dots(
          [
            [236, 116],
            [252, 116],
            [348, 116],
            [364, 116],
          ],
          5,
          BLOOD,
        ),
    )
  );
};

const tiedSheaf = () => {
  const straws = Array.from({ length: 19 }, (unused, k) => {
    const side = (k - 9) / 9;
    const lift = Math.abs(side) * 16;
    return [
      [300 + side * 122, 30 + lift, 12],
      [300 + side * 84, 100, 12],
      [300 + side * 40, 178, 9],
      [300 + side * 84, 270, 12],
      [300 + side * 132, 386 - lift * 0.4, 13],
    ];
  });
  const paints = [CREAM, OCHRE, STRAW];
  return (
    spray(300, 210, 320, 210, "#f8e4a8", 0.5) +
    hand(48, 56, 0.54, -10, BLOOD) +
    hand(552, 56, 0.54, 10, BLOOD) +
    farHerd([
      ["stag", 70, 180, 0.26],
      ["stag", 536, 180, 0.26, -1],
    ]) +
    pigment(
      patch(
        "M128 30C220 4 380 4 472 30 494 150 492 290 480 392 380 408 220 408 120 392 108 290 106 150 128 30Z",
        SOOT,
        spray(300, 200, 170, 150, EARTH, 0.95),
      ) +
        [1, 0, 2]
          .flatMap((turn) =>
            straws
              .filter((unused, k) => k % 3 === turn)
              .map((points) => limb(points, paints[turn])),
          )
          .join("") +
        limb(
          [
            [246, 178, 30],
            [300, 186, 36],
            [354, 178, 30],
          ],
          RED_OCHRE,
        ) +
        limb(
          [
            [336, 190, 18],
            [366, 226, 15],
            [360, 270, 9],
          ],
          RED_OCHRE,
        ) +
        limb(
          [
            [346, 188, 18],
            [392, 212, 14],
            [404, 248, 8],
          ],
          BLOOD,
        ) +
        shaded(oval(66, 372, 78, 20, HIDE), spray(50, 364, 60, 14, CLAY, 0.9)) +
        patch(
          "M30 366C34 316 52 296 68 296S102 316 106 366Z",
          CLAY,
          spray(56, 320, 24, 34, STRAW, 0.95),
        ) +
        limb(
          [
            [32, 356, 13],
            [68, 362, 13],
            [104, 356, 13],
          ],
          COAL,
        ) +
        shaded(oval(538, 364, 66, 34, HIDE), spray(520, 350, 50, 24, CLAY, 0.9)),
    ) +
    fineLines(
      stroke("M250 172C280 182 320 182 350 172M248 188C280 198 320 198 352 188", 5, CREAM) +
        strokes(
          straws.map(([[x, y]]) => [x - 4, y + 8, 6, -18]),
          5,
          OCHRE,
        ) +
        stroke(
          "M496 364A42 21 0 1 1 580 364A42 21 0 1 1 496 364M518 364A20 10 0 1 1 558 364A20 10 0 1 1 518 364",
          6,
          STRAW,
        ) +
        dots([[538, 364]], 5, BLOOD) +
        dots(
          [
            [142, 60],
            [138, 100],
            [136, 140],
            [458, 60],
            [462, 100],
            [464, 140],
          ],
          6,
          OCHRE,
        ) +
        strokes(
          [
            [150, 396, 24, -8],
            [430, 398, -24, -8],
            [206, 402, 20, 0],
            [380, 402, 20, 0],
          ],
          5,
          STRAW,
        ),
    )
  );
};

const smoothedHut = () => {
  const woman = inPose("standing", {
    at: [112, 256],
    size: 1.02,
    skin: COAL,
    light: HIDE,
    pelt: CREAM,
    hair: "bun",
    arms: [
      [
        [56, -94],
        [112, -112],
      ],
      [
        [54, -56],
        [108, -52],
      ],
    ],
  });
  const dome = "M208 402C200 300 224 180 300 116 350 74 440 66 500 104 576 154 596 290 592 402Z";
  const goat = [
    [
      [-34, 0, 42],
      [16, -2, 42],
    ],
    [
      [14, -8, 30],
      [38, -38, 22],
      [56, -38, 24],
      [72, -28, 14],
    ],
    [
      [-38, 8, 18],
      [-42, 52, 11],
    ],
    [
      [-22, 8, 17],
      [-20, 52, 11],
    ],
    [
      [12, 8, 17],
      [10, 52, 11],
    ],
    [
      [26, 4, 17],
      [30, 52, 11],
    ],
    [
      [-52, -8, 12],
      [-64, -22, 7],
    ],
  ];
  return (
    spray(300, 220, 320, 200, "#c2662f", 0.6) +
    hand(46, 56, 0.54, -10, OCHRE) +
    farHerd(
      [
        ["stag", 170, 60, 0.24],
        ["stag", 220, 74, 0.17],
      ],
      CLAY,
      0.6,
    ) +
    pigment(
      limb(
        [
          [396, 90, 30],
          [404, 70, 40],
        ],
        HIDE,
      ) +
        patch(
          dome,
          OCHRE,
          spray(320, 190, 110, 110, STRAW, 0.95) +
            spray(570, 300, 90, 170, HIDE, 0.9) +
            spray(400, 410, 220, 40, HIDE, 0.85),
        ) +
        patch(
          "M330 402C326 330 340 270 384 268 428 268 444 330 442 402Z",
          COAL,
          spray(386, 400, 40, 50, HIDE, 0.9),
        ) +
        woman.paint +
        placed(
          514,
          350,
          0.92,
          0,
          bulk(goat, CHALK, { light: CHALK, shade: CLAY }) +
            limb(
              [
                [50, -48, 9],
                [40, -70, 7],
                [28, -74, 4],
              ],
              SOOT,
            ),
          1,
        ) +
        patch("M20 330H80L72 398H28Z", HIDE, spray(36, 350, 18, 26, CLAY, 0.9)) +
        shaded(oval(50, 330, 30, 11, OCHRE), "") +
        ground(404, COAL),
    ) +
    fineLines(
      woman.lines +
        stroke(
          "M236 226C262 180 300 156 344 148M226 268C262 218 312 190 366 184M224 312C256 262 296 236 334 230M440 118C484 124 520 150 540 186M456 156C494 168 522 200 536 236M470 214C500 226 520 252 530 280",
          9,
          CLAY,
        ) +
        stroke("M322 262C340 238 424 236 448 262", 8, BLOOD) +
        dots(
          [
            [330, 244],
            [350, 232],
            [372, 226],
            [396, 226],
            [418, 232],
            [438, 244],
          ],
          6,
          BLOOD,
        ) +
        dots([[568, 312]], 4, COAL) +
        stroke("M26 328C30 296 70 296 74 328", 6, CREAM) +
        dots(
          [
            [200, 390],
            [186, 380],
            [174, 392],
          ],
          6,
          OCHRE,
        ),
    )
  );
};

export const TECHS = {
  "Home Culture": { seed: 247, draw: cutOpenHouse },
  "Straw Material": { seed: 248, draw: tiedSheaf },
  "Mud Hut": { seed: 249, draw: smoothedHut },
};
