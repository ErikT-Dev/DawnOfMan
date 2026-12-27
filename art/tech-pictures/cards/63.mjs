import { scallop } from "../crafts.mjs";
import { face, lined, painted } from "../figures.mjs";
import { fur } from "../fur.mjs";
import { dots, fill, fineLines, hand, oval, pigment, spray, stroke } from "../paint.mjs";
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
import { bulk, farHerd, fist, patch, ripples } from "../patches.mjs";
import { limb, limbs, placed } from "../shapes.mjs";

const fishForAxe = () => {
  const giver = fist({
    at: [186, 178],
    size: 1.08,
    turn: 4,
    skin: RUST,
    light: STRAW,
    shade: BLOOD,
    mark: CHALK,
  });
  const taker = fist({
    at: [414, 178],
    size: 1.08,
    turn: -4,
    flip: -1,
    skin: STRAW,
    light: CREAM,
    shade: CLAY,
    mark: BLOOD,
  });
  const watcher = (x, look, skin) =>
    face({ at: [x, 362], size: 0.95, look, skin, light: STRAW, hair: "short" });
  const watchers = [
    watcher(48, 1, RUST),
    watcher(118, 1, HIDE),
    watcher(552, -1, OCHRE),
    watcher(484, -1, CLAY),
  ];
  return (
    spray(300, 200, 310, 200, "#b8864e", 0.65) +
    hand(48, 56, 0.56, -10, OCHRE) +
    hand(300, 354, 0.6, 0, OCHRE) +
    pigment(
      patch(
        "M196 150C246 200 256 270 236 326 226 356 210 376 196 390 180 376 166 356 156 326 136 270 146 200 196 150Z",
        BONE,
        spray(170, 270, 30, 110, CHALK, 0.95) + spray(236, 280, 34, 120, "#7a6858", 0.9),
      ) +
        patch(
          "M196 150C186 116 160 80 142 44 176 58 190 58 197 50 206 58 222 58 252 42 236 80 210 116 196 150Z",
          BONE,
          spray(170, 60, 40, 30, CHALK, 0.9),
        ) +
        limb(
          [
            [196, 170, 34],
            [196, 110, 24],
          ],
          BONE,
        ) +
        limb(
          [
            [404, 20, 24],
            [406, 200, 24],
            [402, 388, 28],
          ],
          BRIGHT,
        ) +
        patch(
          "M376 46L440 42C480 38 512 20 544 0 566 50 562 112 536 152 504 126 474 112 440 108L376 106Z",
          "#a89a88",
          spray(546, 80, 50, 100, CHALK, 0.98) + spray(390, 80, 50, 50, SOOT, 0.7),
        ) +
        limbs(
          [
            [
              [384, 40, 12],
              [430, 112, 12],
            ],
            [
              [384, 112, 12],
              [430, 40, 12],
            ],
          ],
          RED_OCHRE,
        ) +
        giver.paint +
        taker.paint +
        painted(watchers),
    ) +
    fineLines(
      giver.lines +
        taker.lines +
        lined(watchers) +
        dots([[196, 352]], 7, COAL) +
        stroke(
          "M174 330Q196 344 218 330M166 296Q196 312 228 296M164 266Q196 282 230 266",
          6,
          RED_OCHRE,
        ) +
        dots(
          [
            [300, 68],
            [300, 94],
            [300, 120],
            [300, 146],
            [300, 172],
            [300, 198],
            [300, 224],
            [300, 250],
          ],
          5,
          STRAW,
        ),
    )
  );
};

const goodsOnTheBeach = () => {
  const bush = (side) => {
    const at = (x) => (side < 0 ? x : 600 - x);
    return patch(
      `M${at(-10)} 420V214C${at(20)} 178 ${at(60)} 186 ${at(80)} 214 ${at(120)} 214 ${at(142)} 252 ${at(136)} 290 ${at(162)} 320 ${at(166)} 380 ${at(150)} 420Z`,
      SOOT,
      spray(at(80), 230, 90, 40, HIDE, 0.8) + spray(at(60), 410, 130, 70, COAL, 0.9),
    );
  };
  const peeper = (x, y, look, skin) =>
    face({ at: [x, y], size: 1.12, look, skin, light: STRAW, hair: look > 0 ? "bun" : "long" });
  const hidden = [
    peeper(56, 176, 1, COAL),
    peeper(112, 210, 1, HIDE),
    peeper(544, 176, -1, RED_OCHRE),
    peeper(488, 210, -1, RUST),
  ];
  const trail = [
    [196, 372, 70],
    [222, 356, 70],
    [178, 392, 60],
    [404, 372, -70],
    [378, 356, -70],
    [422, 392, -60],
  ];
  return (
    spray(300, 250, 260, 170, "#e8c89a", 0.8) +
    farHerd([
      ["bison", 220, 130, 0.3],
      ["stag", 384, 130, 0.16, -1],
    ]) +
    pigment(
      patch(
        "M-10-10H610V92C520 108 440 88 340 100S120 90-10 104Z",
        BLOOD,
        spray(300, 0, 340, 60, COAL, 0.85),
      ) +
        patch(
          "M236 30C262 58 372 58 402 28 398 66 372 80 320 80S242 66 236 30Z",
          COAL,
          spray(320, 40, 70, 14, HIDE, 0.9),
        ) +
        ripples(
          [
            [14, 34, 6],
            [430, 40, 6],
            [24, 74, 8],
            [420, 78, 7],
          ],
          6,
          CREAM,
        ) +
        painted(hidden) +
        bush(-1) +
        bush(1) +
        patch(
          "M182 316C240 296 360 296 420 316 434 338 400 352 300 354 200 352 168 338 182 316Z",
          RED_OCHRE,
          spray(300, 306, 110, 16, RUST, 0.8),
        ) +
        limbs(
          [
            [
              [214, 304, 34],
              [300, 300, 38],
            ],
            [
              [220, 276, 32],
              [292, 272, 34],
            ],
          ],
          HIDE,
        ) +
        limb(
          [
            [222, 250, 28],
            [286, 246, 30],
          ],
          CREAM,
        ) +
        patch(
          "M326 226H392L386 244C414 262 416 300 390 322H328C302 300 304 262 332 244Z",
          COAL,
          spray(330, 268, 30, 40, HIDE, 0.95),
        ) +
        `<g>${placed(262, 330, 0.78, -4, fill("M-44 0C-24-22 14-24 40 0 14 24-24 22-44 0ZM-36 0-66-20-58 0-66 20Z", CHALK))}</g>`,
    ) +
    fineLines(
      lined(hidden) +
        fur(5, 26, 206, 262, 100, 50, 0, 12, 3.4, [SOOT, CLAY]) +
        stroke("M324 280 338 266 352 280 366 266 380 280 394 266M324 298H396", 6, CREAM) +
        stroke("M250 318V340M264 316V342M278 320V340", 4, BLOOD) +
        dots([[286, 326]], 3.4, COAL) +
        stroke(
          "M40 300C46 270 54 254 62 240M70 330C74 300 82 280 92 264M110 340C112 316 118 300 126 288M560 300C554 270 546 254 538 240M530 330C526 300 518 280 508 264M490 340C488 316 482 300 474 288",
          6,
          CLAY,
        ) +
        trail
          .map(([x, y, turn]) =>
            placed(x, y, 0.5, turn, oval(0, 0, 10, 18, HIDE) + oval(0, 26, 8, 10, HIDE)),
          )
          .join(""),
    )
  );
};

const worthInRow = () => {
  const shells = Array.from({ length: 9 }, (unused, k) =>
    scallop(
      432 + (k % 3) * 62,
      88 + Math.floor(k / 3) * 74,
      0.31,
      (k % 3) * 8 - 8,
      k % 2 ? RUST : RED_OCHRE,
      CREAM,
    ),
  );
  const pelt = (x, y, size, turn, colour, light) =>
    placed(
      x,
      y,
      size,
      turn,
      patch(
        "M-24-118C-8-104 8-104 24-118 34-92 40-82 64-96 84-104 98-88 88-70 70-50 56-30 56 0S72 44 92 62C100 82 86 98 66 90 42 80 30 88 14 104L0 140-14 104C-30 88-42 80-66 90-86 98-100 82-92 62-72 44-56 30-56 0S-70-50-88-70C-98-88-84-104-64-96-40-82-34-92-24-118Z",
        colour,
        spray(-20, -30, 50, 80, light, 0.85) + spray(30, 80, 70, 50, COAL, 0.7),
      ),
    );
  return (
    spray(300, 180, 320, 170, "#d8a878", 0.6) +
    hand(560, 370, 0.5, 10, BLOOD) +
    hand(40, 370, 0.5, -10, BLOOD) +
    farHerd([
      ["stag", 150, 40, 0.2],
      ["stag", 356, 34, 0.18, -1],
    ]) +
    pigment(
      limb(
        [
          [92, -10, 8],
          [94, 320, 8],
        ],
        COAL,
      ) +
        patch(
          "M58 88C80 78 108 78 130 88 158 130 158 196 130 240 108 250 80 250 58 240 30 196 30 130 58 88Z",
          RED_OCHRE,
          spray(74, 140, 34, 80, RUST, 0.95) + spray(130, 210, 40, 70, SOOT, 0.8),
        ) +
        limbs(
          [
            [
              [42, 128, 13],
              [94, 136, 14],
              [146, 128, 13],
            ],
            [
              [42, 200, 13],
              [94, 208, 14],
              [146, 200, 13],
            ],
          ],
          CREAM,
        ) +
        pelt(292, 148, 0.92, 9, SOOT, HIDE) +
        pelt(248, 184, 0.92, -8, HIDE, CLAY) +
        shells.map(({ paint }) => paint).join("") +
        bulk(
          [
            [
              [24, 326, 22],
              [300, 318, 26],
              [576, 326, 22],
            ],
          ],
          BRIGHT,
          { light: STRAW, shade: HIDE },
        ) +
        patch("M300 326 354 404H246Z", COAL, spray(290, 370, 30, 40, EARTH, 0.8)),
    ) +
    fineLines(
      shells.map(({ lines }) => lines).join("") +
        placed(248, 184, 0.92, -8, fur(5, 26, -40, -70, 80, 140, 0, 16, 4, [SOOT, STRAW])) +
        placed(292, 148, 0.92, 9, fur(8, 12, 30, -70, 26, 120, 0, 16, 4, [COAL, CLAY])) +
        stroke("M70 318 150 316M420 314 520 318M180 324H240", 4, HIDE) +
        dots(
          [
            [120, 366],
            [146, 374],
            [172, 366],
            [430, 366],
            [456, 374],
            [482, 366],
          ],
          5,
          BLOOD,
        ),
    )
  );
};

export const TECHS = {
  Trading: { seed: 184, draw: fishForAxe },
  "Silent Barter": { seed: 185, draw: goodsOnTheBeach },
  "Value System": { seed: 186, draw: worthInRow },
};
