import { ground } from "../background.mjs";
import { face, lined, painted } from "../figures.mjs";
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
import { bandsOn, bulk, farHerd, patch } from "../patches.mjs";
import { around, limb, limbs, placed, within } from "../shapes.mjs";
import { RUNNING, posed } from "../small_parts.mjs";

const eyeShield = () => {
  const shield =
    "M250 10C330 14 380 110 380 204S330 394 250 400C170 394 120 298 120 204S170 14 250 10Z";
  const arrow = (x, y, turn) => ({
    paint: placed(
      x,
      y,
      1,
      turn,
      limb(
        [
          [0, 0, 11],
          [0, -112, 10],
        ],
        CREAM,
      ) +
        limbs(
          [
            [
              [0, -84, 10],
              [-18, -112, 12],
            ],
            [
              [0, -84, 10],
              [18, -112, 12],
            ],
          ],
          BLOOD,
        ),
    ),
    lines: "",
  });
  const peeking = face({
    at: [438, 118],
    size: 1.7,
    look: -1,
    skin: COAL,
    light: HIDE,
    hair: "short",
    mark: CHALK,
  });
  return (
    spray(260, 200, 300, 220, "#e8b888", 0.6) +
    hand(48, 200, 0.54, -10, BLOOD) +
    farHerd([["bison", 540, 50, 0.4, -1]]) +
    pigment(
      patch(
        "M400 190C460 160 540 190 560 260 574 320 572 370 574 420H372Z",
        COAL,
        spray(480, 240, 80, 60, HIDE, 0.7),
      ) +
        bulk(
          [
            [
              [444, 150, 60],
              [462, 214, 74],
            ],
          ],
          COAL,
          { light: HIDE, shade: COAL },
        ) +
        peeking.paint +
        patch(
          shield,
          OCHRE,
          spray(200, 140, 100, 100, STRAW, 0.9) + spray(360, 330, 90, 120, HIDE, 0.8),
        ) +
        within(
          fill(shield, COAL),
          fill("M100 0H400V92C320 74 180 74 100 92Z", BLOOD) +
            fill("M100 318C180 336 320 336 400 318V410H100Z", BLOOD),
        ) +
        patch(
          "M136 204C190 128 310 128 364 204 310 280 190 280 136 204Z",
          CHALK,
          spray(250, 270, 110, 30, CLAY, 0.8),
        ) +
        shaded(oval(250, 204, 54, 54, HIDE), spray(236, 186, 40, 40, RUST, 0.95)) +
        oval(250, 204, 26, 28, COAL) +
        limbs(
          [
            [
              [402, 246, 24],
              [360, 240, 22],
            ],
            [
              [404, 270, 24],
              [358, 266, 22],
            ],
            [
              [404, 294, 24],
              [362, 292, 21],
            ],
          ],
          COAL,
        ) +
        arrow(178, 84, -34).paint +
        arrow(172, 336, -122).paint +
        arrow(316, 362, 146).paint +
        ground(406, EARTH),
    ) +
    fineLines(
      peeking.lines +
        dots([[240, 192]], 7, CHALK) +
        stroke(
          "M172 74 192 48 212 74 232 48 252 74 272 48 292 74 312 48 330 74M172 338 192 362 212 338 232 362 252 338 272 362 292 338 312 362 330 338",
          8,
          CREAM,
        ) +
        dots(
          around(13, 250, 204, 118, 98, 0.15, Math.PI * 2 + 0.15).filter(
            ([, y]) => y < 142 || y > 266,
          ),
          6,
          BLOOD,
        ) +
        bandsOn(
          [
            [480, 330, 0, 34],
            [482, 350, 0, 34],
            [484, 370, 0, 34],
          ],
          8,
          CREAM,
        ) +
        dots(
          [
            [424, 196],
            [442, 206],
            [462, 212],
            [482, 210],
          ],
          7,
          CREAM,
        ),
    )
  );
};

const hollowEyes = () => {
  const mask =
    "M300 14C380 14 420 70 418 150 416 230 372 316 300 318 228 316 184 230 182 150 180 70 220 14 300 14Z";
  const beard = Array.from({ length: 21 }, (unused, k) => {
    const side = (k - 10) / 10;
    return [
      [300 + side * 104, 268 - side * side * 46, 14],
      [300 + side * 126, 330 - side * side * 20, 13],
      [300 + side * 146 + ((k * 7) % 5) * 3, 396 - Math.abs(side) * 34, 5],
    ];
  });
  const dancer = (x, look, skin, pelt) =>
    posed({
      at: [x, 336],
      size: 1.4,
      look,
      skin,
      pelt,
      ...RUNNING,
      arms: [
        [
          [24, -44],
          [30, -68],
        ],
        [
          [-10, -40],
          [-22, -58],
        ],
      ],
    });
  const flipped = (art) => art + `<g transform="translate(600 0) scale(-1 1)">${art}</g>`;
  return (
    spray(300, 190, 270, 210, "#a86a3e", 0.8) +
    hand(54, 60, 0.58, -10, OCHRE) +
    hand(546, 60, 0.58, 10, OCHRE) +
    farHerd(
      [
        ["stag", 76, 180, 0.24],
        ["stag", 524, 180, 0.24, -1],
      ],
      CLAY,
      0.55,
    ) +
    pigment(
      limbs(
        beard.filter((unused, k) => k % 2 === 0),
        OCHRE,
      ) +
        limbs(
          beard.filter((unused, k) => k % 2 === 1),
          STRAW,
        ) +
        flipped(
          limb(
            [
              [190, 130, 12],
              [142, 150, 9],
              [124, 210, 9],
              [138, 258, 8],
            ],
            CREAM,
          ),
        ) +
        patch(
          mask,
          RUST,
          spray(250, 90, 90, 90, STRAW, 0.7) +
            spray(400, 240, 70, 120, BLOOD, 0.95) +
            spray(300, 320, 120, 40, SOOT, 0.7),
        ) +
        flipped(patch("M212 84C230 60 270 62 288 86L280 106C260 94 236 94 220 106Z", CREAM, "")) +
        flipped(oval(248, 136, 37, 31, CREAM)) +
        flipped(oval(248, 138, 25, 21, COAL)) +
        patch(
          "M286 118H314L332 208C318 220 282 220 268 208Z",
          RED_OCHRE,
          spray(290, 170, 16, 50, STRAW, 0.7),
        ) +
        shaded(oval(300, 256, 54, 27, COAL), "") +
        dancer(110, 1, RUST, CREAM) +
        dancer(490, -1, CLAY, BLOOD) +
        ground(402, EARTH),
    ) +
    fineLines(
      fill(
        "M258 240 268 256 278 236ZM282 234 292 254 302 233ZM306 233 316 254 326 236ZM328 238 336 254 344 246ZM264 272 274 256 284 280ZM290 282 300 260 310 282ZM316 280 326 258 336 272Z",
        CHALK,
      ) +
        strokes(
          [
            [240, 34, 0, 22],
            [264, 26, 0, 24],
            [288, 22, 0, 26],
            [312, 22, 0, 26],
            [336, 26, 0, 24],
            [360, 34, 0, 22],
          ],
          8,
          SOOT,
        ) +
        flipped(
          strokes(
            [
              [204, 186, 40, 12],
              [206, 206, 38, 12],
              [212, 226, 32, 10],
            ],
            8,
            CHALK,
          ) +
            dots(
              [
                [196, 126],
                [198, 106],
              ],
              5,
              STRAW,
            ),
        ),
    )
  );
};

const shoutingRank = () => {
  const warrior = (x, skin, light, mark) => {
    const { paint, lines } = face({
      at: [x, 190],
      size: 1.75,
      turn: -12,
      skin,
      light,
      hair: "short",
      mark,
    });
    return {
      paint:
        limb(
          [
            [x + 78, 420, 9],
            [x + 74, 60, 9],
          ],
          STRAW,
        ) +
        patch(
          `M${x + 74} 6L${x + 92} 44 ${x + 74} 74 ${x + 56} 44Z`,
          CHALK,
          spray(x + 84, 60, 16, 24, CLAY, 0.8),
        ) +
        bulk(
          [
            [
              [x - 26, 250, 60],
              [x - 14, 320, 124],
              [x - 14, 420, 134],
            ],
          ],
          skin,
          { light, shade: SOOT },
        ) +
        paint +
        fill(
          `M${x + 14} 216C${x + 30} 208 ${x + 46} 208 ${x + 54} 214 ${x + 52} 232 ${x + 42} 244 ${x + 28} 242 ${x + 16} 238 ${x + 10} 226 ${x + 14} 216Z`,
          RED_OCHRE,
        ) +
        limb(
          [
            [x + 10, 400, 40],
            [x + 74, 352, 28],
            [x + 78, 316, 30],
          ],
          skin,
        ),
      lines:
        lines +
        stroke(`M${x + 22} 215L${x + 48} 212`, 7, CHALK) +
        dots(
          [
            [x - 44, 266],
            [x - 28, 274],
            [x - 10, 276],
            [x + 8, 272],
          ],
          8,
          mark,
        ) +
        bandsOn(
          [
            [x - 14, 336, 0, 34],
            [x - 14, 354, 0, 34],
          ],
          7,
          mark,
        ),
    };
  };
  const rank = [
    warrior(62, COAL, HIDE, CHALK),
    warrior(204, CLAY, STRAW, BLOOD),
    warrior(346, COAL, HIDE, CHALK),
    warrior(488, CLAY, STRAW, BLOOD),
  ];
  return (
    spray(300, 170, 330, 200, "#c2662f", 0.7) +
    farHerd(
      [
        ["stag", 80, 60, 0.2],
        ["bison", 270, 50, 0.34],
      ],
      CLAY,
      0.6,
    ) +
    pigment(painted([...rank].reverse())) +
    fineLines(
      lined(rank) +
        [62, 204, 346, 488]
          .map((x) =>
            strokes(
              [
                [x + 74, 160, 20, -14],
                [x + 88, 182, 24, -4],
              ],
              7,
              OCHRE,
            ),
          )
          .join(""),
    )
  );
};

export const TECHS = {
  Shield: { seed: 250, draw: eyeShield },
  Mask: { seed: 251, draw: hollowEyes },
  "War Chanting": { seed: 252, draw: shoutingRank },
};
