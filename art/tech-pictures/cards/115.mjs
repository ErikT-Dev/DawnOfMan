import { lined, painted } from "../figures.mjs";
import { dots, fineLines, hand, oval, pigment, shaded, spray, stroke, strokes } from "../paint.mjs";
import {
  BLOOD,
  BONE,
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
import { bulk, farHerd, patch } from "../patches.mjs";
import { inPose } from "../poses.mjs";
import { around, limb, line, placed } from "../shapes.mjs";

const armorOnHanging = () => {
  const both = (art) => art + placed(600, 0, 1, 0, art, -1);
  const guard = (x) =>
    inPose("front", {
      at: [x, 296],
      size: 0.56,
      skin: COAL,
      light: HIDE,
      pelt: BLOOD,
      hair: "short",
      arms: [
        [
          [-44, -46],
          [-36, -8],
        ],
        [
          [44, -46],
          [36, -8],
        ],
      ],
    });
  const guards = [guard(58), guard(542)];
  return (
    spray(300, 200, 330, 190, "#f0dcae", 0.5) +
    hand(48, 60, 0.52, -10, BLOOD) +
    farHerd([["stag", 546, 74, 0.26, -1]]) +
    pigment(
      patch("M-10 372C150 364 440 366 610 374V420H-10Z", HIDE) +
        patch(
          "M116-10H484C478 130 486 280 480 420H120C114 280 122 130 116-10Z",
          COAL,
          spray(300, 200, 190, 190, EARTH, 0.95),
        ) +
        painted(guards) +
        both(
          patch(
            "M224 312C246 304 270 306 286 314 288 350 278 386 270 420H236C226 386 216 350 224 312Z",
            BRIGHT,
            spray(248, 334, 20, 44, CHALK, 0.9) + spray(278, 380, 20, 50, HIDE, 0.8),
          ),
        ) +
        patch(
          "M212 96C206 20 256-4 300-4S394 20 388 96L362 94C356 50 332 34 300 34S244 50 238 94Z",
          RED_OCHRE,
          spray(260, 20, 60, 40, RUST, 1),
        ) +
        patch(
          "M248 138C242 78 266 42 300 42S358 78 352 138L330 148 322 104 308 100 304 126H296L292 100 278 104 270 148Z",
          BRIGHT,
          spray(282, 66, 40, 30, CHALK, 1) + spray(346, 120, 20, 40, HIDE, 0.8),
        ) +
        patch(
          "M200 154C224 142 250 142 262 150 276 176 324 176 338 150 350 142 376 142 400 154 412 182 406 206 392 226 392 250 398 276 408 298 370 312 230 312 192 298 202 276 208 250 208 226 194 206 188 182 200 154Z",
          BRIGHT,
          spray(262, 176, 90, 50, CHALK, 1) +
            spray(300, 314, 130, 34, HIDE, 0.95) +
            spray(300, 230, 18, 60, HIDE, 0.6),
        ),
    ) +
    fineLines(
      lined(guards) +
        both(
          dots(
            [
              [214, 222],
              [236, 232],
              [260, 232],
              [282, 224],
              [222, 262],
              [244, 268],
              [268, 270],
              [290, 270],
              [214, 292],
              [236, 298],
              [260, 301],
              [284, 302],
              [212, 166],
              [230, 156],
            ],
            5,
            CREAM,
          ) + stroke("M252 322Q258 360 252 404", 5, HIDE),
        ) +
        strokes(
          [
            [222, 66, 22, 8],
            [234, 40, 18, 16],
            [256, 18, 12, 20],
            [284, 6, 4, 24],
            [316, 6, -4, 24],
            [344, 18, -12, 20],
            [366, 40, -18, 16],
            [378, 66, -22, 8],
          ],
          6,
          CREAM,
        ) +
        stroke(
          "M214 196 236 212 258 200 279 216 300 204 321 216 342 200 364 212 386 196",
          7,
          HIDE,
        ) +
        dots(
          [
            [262, 82],
            [276, 70],
            [300, 66],
            [324, 70],
            [338, 82],
          ],
          4,
          HIDE,
        ) +
        strokes(
          [
            [140, 30, 0, 30],
            [140, 90, 0, 30],
            [140, 150, 0, 30],
            [140, 210, 0, 30],
            [140, 270, 0, 30],
            [140, 330, 0, 30],
            [460, 30, 0, 30],
            [460, 90, 0, 30],
            [460, 150, 0, 30],
            [460, 210, 0, 30],
            [460, 270, 0, 30],
            [460, 330, 0, 30],
          ],
          6,
          CLAY,
        ),
    )
  );
};

const weaponsInTheBucket = () => {
  const shine = (x, y) => spray(x, y, 26, 60, CHALK, 1);
  const wood = (top) =>
    limb(
      [
        [0, 0, 17],
        [0, top, 17],
      ],
      STRAW,
    ) +
    limb(
      [
        [5, 0, 6],
        [5, top, 6],
      ],
      HIDE,
    );
  const guard = (x, look, pelt) =>
    inPose("standing", {
      at: [x, 316],
      size: 0.52,
      look,
      skin: COAL,
      light: HIDE,
      pelt,
      hair: "short",
      arms: [
        [
          [-20, -40],
          [4, -10],
        ],
        [
          [34, -70],
          [62, -96],
        ],
      ],
    });
  const guards = [guard(132, 1, OCHRE), guard(496, -1, CREAM)];
  return (
    spray(300, 190, 280, 200, "#c2562f", 0.7) +
    hand(48, 48, 0.52, -10, OCHRE) +
    farHerd(
      [
        ["stag", 196, 50, 0.22],
        ["stag", 420, 48, 0.22, -1],
      ],
      CLAY,
      0.6,
    ) +
    pigment(
      patch("M-10 384C150 374 440 376 610 386V420H-10Z", SOOT) +
        painted(guards) +
        placed(
          286,
          372,
          1,
          -36,
          wood(-300) +
            patch(
              "M-6-322C-36-318-70-338-96-356-120-312-120-258-96-214-70-234-36-258-6-256H20V-322Z",
              BRIGHT,
              shine(-84, -300) + spray(-20, -262, 50, 24, HIDE, 0.9),
            ),
        ) +
        placed(
          314,
          372,
          1,
          36,
          wood(-296) +
            patch(
              "M0-412C38-374 40-326 13-286H-13C-40-326-38-374 0-412Z",
              BRIGHT,
              shine(-12, -350) + spray(20, -310, 20, 60, HIDE, 0.8),
            ) +
            limb(
              [
                [-10, -280, 13],
                [10, -280, 13],
              ],
              BLOOD,
            ),
        ) +
        patch(
          "M284 236C286 170 258 110 300 6 342 110 314 170 316 236Z",
          BRIGHT,
          shine(286, 110) + spray(326, 150, 20, 90, HIDE, 0.8),
        ) +
        limb(
          [
            [300, 256, 25],
            [300, 320, 25],
          ],
          BLOOD,
        ) +
        bulk(
          [
            [
              [256, 250, 18],
              [300, 238, 26],
              [344, 250, 18],
            ],
          ],
          BRIGHT,
          { light: CHALK, shade: HIDE },
        ) +
        patch(
          "M212 300C260 312 340 312 388 300L368 412H232Z",
          HIDE,
          spray(262, 330, 60, 70, CLAY, 1) + spray(350, 390, 60, 50, COAL, 0.8),
        ),
    ) +
    fineLines(
      lined(guards) +
        stroke("M300 40V222", 5, HIDE) +
        strokes(
          [
            [290, 272, 20, 6],
            [290, 288, 20, 6],
          ],
          5,
          OCHRE,
        ) +
        stroke("M220 318Q300 334 380 318", 7, CREAM) +
        stroke(
          "M228 352 246 370 264 352 282 370 300 352 318 370 336 352 354 370 372 352",
          6,
          OCHRE,
        ) +
        dots(
          [
            [150, 392],
            [186, 398],
            [420, 396],
            [456, 390],
          ],
          5,
          CLAY,
        ),
    )
  );
};

const broochAndNeckPlate = () => {
  const spiral = (x, y, turn) =>
    Array.from({ length: 58 }, (unused, k) => [
      x + Math.cos(turn + k * 0.34) * (6 + k * 1.5),
      y + Math.sin(turn + k * 0.34) * (6 + k * 1.5),
    ]);
  const wire = (points) =>
    shaded(
      stroke(line(points), 15, BRIGHT),
      spray(points[0][0] - 24, points[0][1] - 40, 74, 60, CHALK, 0.95) +
        spray(points[0][0] + 40, points[0][1] + 66, 80, 44, HIDE, 0.7),
    );
  return (
    spray(300, 200, 330, 200, "#a4683a", 0.5) +
    hand(48, 372, 0.48, -10, OCHRE) +
    farHerd([["stag", 250, 60, 0.26]], CLAY, 0.55) +
    pigment(
      bulk(
        [
          [
            [196, 128, 16],
            [226, 190, 22],
            [208, 236, 16],
          ],
        ],
        BRIGHT,
        { light: STRAW, shade: HIDE },
      ) +
        wire(spiral(116, 112, 0.6)) +
        wire(spiral(170, 290, 3.4)) +
        patch(
          "M302 34C286 190 340 326 440 330 540 326 594 190 578 34 562 158 516 222 440 224 364 222 318 158 302 34Z",
          BRIGHT,
          spray(334, 190, 50, 90, CHALK, 1) +
            spray(480, 330, 110, 40, HIDE, 0.95) +
            spray(566, 130, 30, 80, HIDE, 0.5),
        ) +
        limb(
          [
            [440, 150, 17],
            [440, 208, 15],
          ],
          HIDE,
        ) +
        shaded(
          oval(440, 98, 60, 58, STRAW),
          spray(420, 76, 44, 40, CHALK, 1) + spray(464, 140, 50, 34, HIDE, 0.8),
        ) +
        limb(
          [
            [300, 382, 5],
            [470, 366, 11],
          ],
          BONE,
        ) +
        shaded(oval(484, 364, 20, 19, BLOOD), spray(478, 356, 14, 12, RUST, 1)),
    ) +
    fineLines(
      stroke(
        "M322 170 342 178 334 200 358 204 356 228 380 230 384 254 406 250 418 274 440 260 462 274 474 250 496 254 500 230 524 228 522 204 546 200 538 178 558 170",
        6,
        BLOOD,
      ) +
        dots(
          [
            [380, 290],
            [410, 304],
            [440, 308],
            [470, 304],
            [500, 290],
          ],
          5,
          SOOT,
        ) +
        dots(around(14, 440, 98, 44, 42), 3.6, HIDE) +
        dots(
          [
            [290, 20],
            [36, 220],
            [70, 250],
            [280, 330],
            [560, 372],
            [530, 384],
            [588, 300],
            [260, 130],
          ],
          5,
          OCHRE,
        ),
    )
  );
};

export const TECHS = {
  "Bronze Armor": { seed: 340, draw: armorOnHanging },
  "Bronze Weapons": { seed: 341, draw: weaponsInTheBucket },
  "Bronze Jewelry": { seed: 342, draw: broochAndNeckPlate },
};
