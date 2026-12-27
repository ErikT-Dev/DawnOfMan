import { ground, stagAt } from "../background.mjs";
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
  RUST,
  SOOT,
  STRAW,
} from "../palette.mjs";
import { bulk, farHerd, fist, hairs, mirrored, patch } from "../patches.mjs";
import { around, limb, limbs, placed, within } from "../shapes.mjs";
import { STANDING, posed } from "../small_parts.mjs";
import { wheel } from "../workshop_parts.mjs";

const toysOnTheFloor = () => {
  const wheel = (x, y) =>
    shaded(oval(x, y, 38, 38, CREAM), spray(x + 16, y + 20, 34, 30, CLAY, 0.8));
  const bear = [
    [
      [84, 180, 104],
      [150, 160, 116],
      [226, 162, 100],
    ],
    [
      [106, 200, 48],
      [100, 280, 42],
    ],
    [
      [232, 200, 46],
      [240, 280, 42],
    ],
    [
      [250, 140, 74],
      [286, 112, 82],
    ],
    [
      [300, 126, 50],
      [338, 136, 34],
    ],
    [
      [258, 74, 28],
      [262, 66, 24],
    ],
    [
      [312, 72, 26],
      [316, 64, 22],
    ],
  ];
  const cord = [
    [350, 146, 9],
    [372, 200, 8],
    [352, 260, 8],
    [380, 330, 8],
    [410, 384, 7],
  ];
  return (
    spray(240, 200, 320, 200, "#c2662f", 0.6) +
    hand(40, 50, 0.58, -10, STRAW) +
    pigment(
      limb(
        [
          [60, 296, 12],
          [290, 296, 12],
        ],
        SOOT,
      ) +
        bulk(bear, OCHRE, { light: STRAW, shade: HIDE }) +
        wheel(100, 300) +
        wheel(242, 300) +
        limb(cord, CREAM) +
        limbs(
          [
            [
              [390, 74, 7],
              [600, 114, 7],
            ],
          ],
          STRAW,
        ) +
        shaded(oval(490, 92, 80, 78, CHALK), spray(520, 140, 70, 60, CLAY, 0.75)) +
        stagAt(488, 88, 0.42, BLOOD) +
        limbs(
          mirrored(
            [
              [498, 262, 34],
              [452, 304, 28],
              [440, 330, 22],
            ],
            498,
          ),
          CLAY,
        ) +
        patch(
          "M476 240H520C540 290 556 340 566 392H430C440 340 456 290 476 240Z",
          COAL,
          spray(480, 290, 40, 70, HIDE, 0.8),
        ) +
        shaded(oval(498, 212, 36, 36, STRAW), spray(512, 230, 26, 24, CLAY, 0.8)) +
        patch("M460 210C456 160 540 160 536 210 520 194 476 194 460 210Z", COAL) +
        ground(402, EARTH),
    ) +
    fineLines(
      stroke(
        "M112 122C120 156 120 190 110 222M148 110C156 150 156 190 148 222M184 112C192 150 192 184 186 214",
        11,
        BLOOD,
      ) +
        hairs(bear.slice(3, 4), 6, 14, [10, 4], [HIDE, CREAM]) +
        dots(
          [
            [294, 100],
            [346, 128],
          ],
          7,
          COAL,
        ) +
        dots(
          [
            [100, 300],
            [242, 300],
          ],
          9,
          SOOT,
        ) +
        dots([...around(8, 100, 300, 24, 24), ...around(8, 242, 300, 24, 24)], 4, BLOOD) +
        dots(
          [
            [486, 212],
            [512, 212],
          ],
          4.4,
          COAL,
        ) +
        stroke("M488 228Q498 234 510 228", 4, COAL) +
        stroke("M462 300H536M452 334H546M444 366H554", 7, CREAM) +
        dots(
          [
            [474, 317],
            [498, 317],
            [522, 317],
          ],
          5,
          OCHRE,
        ),
    )
  );
};

const ravenBearFish = () => {
  const wing =
    "M262 40C190 6 120 4 58 14 72 34 86 40 100 44 96 60 112 70 128 70 128 88 146 94 162 92 166 108 186 114 204 108 222 118 244 118 262 112Z";
  const flipped = (art) => art + `<g transform="translate(600 0) scale(-1 1)">${art}</g>`;
  const watcher = (x, look, skin, pelt) =>
    posed({
      at: [x, 340],
      size: 1.15,
      look,
      skin,
      pelt,
      ...STANDING,
      arms: [
        [
          [18, -44],
          [24, -68],
        ],
        [
          [-12, -14],
          [-8, 2],
        ],
      ],
    });
  return (
    spray(300, 200, 260, 220, "#e8b888", 0.65) +
    hand(50, 180, 0.6, -10, BLOOD) +
    hand(550, 180, 0.6, 10, BLOOD) +
    farHerd([
      ["stag", 120, 210, 0.3],
      ["bison", 480, 210, 0.5, -1],
    ]) +
    pigment(
      flipped(patch(wing, COAL, spray(180, 30, 110, 30, HIDE, 0.6))) +
        patch("M232 268H368V420H232Z", SOOT, spray(260, 340, 40, 80, EARTH, 0.95)) +
        patch(
          "M226 134H374L368 274H232Z",
          RED_OCHRE,
          spray(260, 180, 60, 60, RUST, 0.95) + spray(340, 270, 90, 30, SOOT, 0.7),
        ) +
        flipped(patch("M220 120H262V158H226Z", BLOOD)) +
        patch(
          "M238 140V70C240 16 360 16 362 70V140C330 152 270 152 238 140Z",
          COAL,
          spray(280, 50, 40, 40, HIDE, 0.7),
        ) +
        flipped(oval(270, 66, 21, 21, CHALK)) +
        patch("M282 74C292 64 308 64 318 74L300 124Z", OCHRE, spray(294, 80, 12, 24, STRAW, 0.95)) +
        flipped(oval(264, 176, 19, 17, CHALK)) +
        oval(300, 196, 20, 13, COAL) +
        fill("M246 220H354L346 258H254Z", COAL) +
        placed(
          300,
          344,
          1.35,
          -90,
          fill("M-44 0C-24-26 14-28 40 0 14 28-24 26-44 0ZM-36 0-66-24-58 0-66 24Z", CHALK),
        ) +
        [
          watcher(72, 1, COAL, CREAM),
          watcher(148, 1, BLOOD, OCHRE),
          watcher(528, -1, COAL, RED_OCHRE),
          watcher(452, -1, HIDE, CREAM),
        ].join("") +
        ground(396, EARTH),
    ) +
    fineLines(
      flipped(
        stroke(
          "M92 24C150 24 210 40 244 56M124 52C170 54 214 68 242 80M164 80C196 82 222 90 242 98",
          7,
          CREAM,
        ) +
          dots([[272, 66]], 9, COAL) +
          dots([[266, 176]], 8, COAL),
      ) +
        fill(
          "M250 222 264 242 276 222ZM282 222 294 242 306 222ZM314 222 326 242 338 222ZM264 258 276 240 288 258ZM298 258 310 240 322 258Z",
          CHALK,
        ) +
        dots([[300, 308]], 5, COAL) +
        stroke(
          "M278 338Q300 350 322 338M280 358Q300 370 320 358M284 378Q300 388 316 378",
          5,
          BLOOD,
        ) +
        dots(
          [
            [246, 292],
            [246, 322],
            [246, 352],
            [354, 292],
            [354, 322],
            [354, 352],
          ],
          5,
          OCHRE,
        ),
    )
  );
};

const facelessWoman = () => {
  const body = { light: RED_OCHRE, shade: SOOT };
  const swell = { light: OCHRE, shade: BLOOD };
  const carver = fist({
    at: [486, 196],
    size: 0.92,
    turn: 24,
    flip: -1,
    skin: COAL,
    light: HIDE,
    elbow: [-220, 90],
  });
  return (
    spray(280, 200, 260, 210, "#d8a878", 0.6) +
    hand(60, 64, 0.62, -10, BLOOD) +
    farHerd([
      ["stag", 100, 170, 0.28],
      ["bison", 80, 290, 0.42],
    ]) +
    pigment(
      bulk(
        [
          [
            [250, 290, 92],
            [262, 344, 64],
            [274, 398, 34],
          ],
        ],
        BLOOD,
        body,
      ) +
        bulk(
          [
            [
              [330, 290, 92],
              [318, 344, 64],
              [306, 398, 34],
            ],
          ],
          BLOOD,
          body,
        ) +
        bulk(
          [
            [
              [290, 122, 70],
              [290, 160, 132],
              [290, 210, 140],
              [290, 256, 190],
              [290, 290, 176],
            ],
          ],
          BLOOD,
          body,
        ) +
        bulk(
          [
            [
              [290, 270, 92],
              [290, 276, 96],
            ],
          ],
          RUST,
          swell,
        ) +
        bulk(
          [
            [
              [252, 172, 46],
              [246, 196, 62],
            ],
          ],
          CLAY,
          { light: STRAW, shade: BLOOD },
        ) +
        bulk(
          [
            [
              [328, 172, 46],
              [334, 196, 62],
            ],
          ],
          CLAY,
          { light: STRAW, shade: BLOOD },
        ) +
        limbs(
          mirrored(
            [
              [238, 138, 22],
              [228, 156, 18],
              [250, 160, 14],
              [274, 156, 10],
            ],
            290,
          ),
          SOOT,
        ) +
        shaded(oval(290, 72, 48, 54, HIDE), spray(270, 50, 40, 40, CLAY, 0.9)) +
        limb(
          [
            [376, 178, 12],
            [430, 178, 26],
            [474, 180, 26],
          ],
          "#6a5a4e",
        ) +
        carver.paint +
        ground(404, EARTH),
    ) +
    fineLines(
      carver.lines +
        within(
          oval(290, 72, 48, 54, COAL),
          dots(
            [22, 40, 58, 76, 94, 112].flatMap((y, row) =>
              Array.from({ length: 8 }, (unused, k) => [236 + k * 17 + (row % 2) * 8, y]),
            ),
            5,
            CREAM,
          ),
        ) +
        dots([[290, 276]], 6, SOOT) +
        stroke("M208 306Q290 352 372 306", 6, CREAM) +
        stroke("M290 334V392", 7, SOOT) +
        strokes(
          [
            [386, 200, 14, 14],
            [404, 206, 8, 18],
            [372, 206, 6, 18],
          ],
          6,
          HIDE,
        ) +
        dots(
          [
            [186, 392],
            [212, 398],
            [388, 392],
            [414, 384],
            [440, 396],
            [400, 370],
          ],
          6,
          RUST,
        ),
    )
  );
};

export const TECHS = {
  "Child Toys": { seed: 205, draw: toysOnTheFloor },
  Totem: { seed: 206, draw: ravenBearFish },
  Statuette: { seed: 207, draw: facelessWoman },
};
