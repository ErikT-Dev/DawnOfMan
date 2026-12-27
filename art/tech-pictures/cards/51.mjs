import { tufts } from "../fur.mjs";
import { dots, fill, fineLines, hand, oval, pigment, shaded, spray, stroke } from "../paint.mjs";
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
import { farHerd, fist, patch } from "../patches.mjs";
import { limb, limbs, placed } from "../shapes.mjs";
import { RUNNING, posed } from "../small_parts.mjs";

const slicedRoots = () => {
  const chopper = fist({
    at: [350, 74],
    size: 0.98,
    turn: -12,
    flip: -1,
    skin: COAL,
    light: EARTH,
    shade: COAL,
    elbow: [-260, -10],
  });
  const slices = [
    [82, 296, 30],
    [140, 290, 33],
    [202, 284, 36],
  ];
  return (
    spray(280, 210, 320, 190, "#f8e4a8", 0.6) +
    hand(50, 60, 0.58, -10, BLOOD) +
    farHerd([
      ["bison", 160, 70, 0.5],
      ["bison", 232, 60, 0.38],
    ]) +
    pigment(
      patch(
        "M-10 326C120 314 460 312 610 326V362C460 372 140 374-10 364Z",
        HIDE,
        spray(300, 322, 330, 16, CLAY, 0.9) + spray(300, 370, 330, 26, COAL, 0.8),
      ) +
        limbs(
          [
            [
              [92, 366, 36],
              [80, 420, 32],
            ],
            [
              [508, 366, 36],
              [520, 420, 32],
            ],
          ],
          SOOT,
        ) +
        patch(
          "M290 232C360 214 470 236 590 312 520 328 360 326 286 320 268 290 270 250 290 232Z",
          RED_OCHRE,
          spray(400, 246, 150, 36, RUST, 0.9) + spray(420, 330, 180, 26, SOOT, 0.7),
        ) +
        slices
          .map(
            ([x, y, r]) =>
              shaded(oval(x, y, r * 0.86, r, RED_OCHRE), spray(x, y + r, r, r * 0.6, SOOT, 0.5)) +
              oval(x - 2, y - 1, r * 0.58, r * 0.7, STRAW),
          )
          .join("") +
        patch(
          "M236 76C280 58 340 60 372 78 376 160 366 250 342 318 316 330 280 328 256 316 236 240 228 150 236 76Z",
          "#8a7a6c",
          spray(262, 180, 34, 140, CHALK, 0.95) +
            spray(358, 160, 30, 150, SOOT, 0.7) +
            spray(300, 326, 70, 26, CHALK, 0.9),
        ) +
        chopper.paint,
    ) +
    fineLines(
      chopper.lines +
        stroke("M400 250 424 262M450 262 478 278M500 288 526 300M386 290 416 298", 5, SOOT) +
        stroke("M200 208 176 190M204 236 174 230M394 184 420 168M392 212 424 206", 7, RED_OCHRE) +
        stroke("M290 110C288 170 292 230 300 290M318 110C320 170 318 230 314 280", 4, "#8a7a68") +
        slices.map(([x, y]) => dots([[x - 2, y - 1]], 5, RED_OCHRE)).join("") +
        dots(
          [
            [36, 312],
            [52, 304],
            [262, 312],
            [24, 296],
          ],
          6,
          RUST,
        ) +
        stroke("M20 344H180M230 350H400M440 344H580", 4, SOOT),
    )
  );
};

const cobbleChopper = () => {
  const splinters = [
    [128, 176, -40],
    [172, 132, -62],
    [96, 226, -18],
    [214, 178, -70],
    [470, 372, 20],
    [520, 356, -20],
  ];
  return (
    spray(330, 200, 300, 200, "#d8a878", 0.6) +
    hand(48, 56, 0.58, -10, BLOOD) +
    farHerd([
      ["stag", 124, 60, 0.26],
      ["stag", 178, 72, 0.2],
    ]) +
    pigment(
      patch(
        "M-10 262C60 252 130 262 196 258L262 326 336 368 420 316 610 288V372C480 396 380 408 270 404S80 376-10 364Z",
        HIDE,
        spray(100, 262, 160, 24, CLAY, 0.8) + spray(300, 412, 340, 46, COAL, 0.8),
      ) +
        fill("M196 256 420 312 336 372 254 330Z", STRAW) +
        limbs(
          [
            [
              [70, 268, 30],
              [56, 210, 20],
              [70, 160, 10],
            ],
            [
              [62, 214, 12],
              [34, 184, 8],
            ],
          ],
          HIDE,
        ) +
        patch(
          "M288 128C312 44 420 6 506 34 590 64 604 160 566 222 530 280 470 300 420 312L388 332 372 304 344 330 326 294 296 310 288 270 256 262C250 210 272 170 288 128Z",
          "#5c4230",
          spray(410, 60, 170, 70, BONE, 0.75) + spray(560, 240, 90, 90, COAL, 0.85),
        ) +
        patch(
          "M262 196C310 176 360 194 402 222 430 240 452 264 462 296L420 312 388 332 372 304 344 330 326 294 296 310 288 270 256 262Z",
          COAL,
          spray(300, 220, 60, 30, "#8a7a68", 0.7),
        ) +
        splinters
          .map(([x, y, turn]) =>
            placed(x, y, 1.1, turn, fill("M-24 0C-8-10 10-8 26 0 8 8-10 9-24 0Z", BRIGHT)),
          )
          .join("") +
        splinters
          .slice(0, 4)
          .map(([x, y, turn]) =>
            placed(
              x + 18,
              y + 34,
              0.6,
              turn + 30,
              fill("M-24 0C-8-10 10-8 26 0 8 8-10 9-24 0Z", HIDE),
            ),
          )
          .join(""),
    ) +
    fineLines(
      stroke(
        "M284 206C290 230 294 250 290 268M322 200C330 230 332 262 328 290M362 206C376 240 380 274 374 300M402 226C416 254 422 282 420 308",
        5,
        BONE,
      ) +
        dots(tufts(12, 46, 330, 50, 220, 150, 0, 0), 3.4, BONE) +
        stroke(
          "M20 296C60 290 100 300 150 298M30 336C90 330 160 350 226 356M460 338C500 326 550 330 590 322M420 372C470 370 530 360 580 348",
          5,
          SOOT,
        ) +
        stroke("M236 300 262 288M262 322 292 316M300 344 322 338", 4, CLAY) +
        stroke("M236 118C246 84 262 58 284 38M212 104C222 76 236 52 254 34", 7, RED_OCHRE),
    )
  );
};

const eruption = () => {
  const bomb = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      limb(
        [
          [0, 0, 26],
          [(300 - x) * 0.12, 26, 12],
          [(300 - x) * 0.2, 48, 4],
        ],
        RUST,
      ) + oval(0, 0, 17, 16, COAL),
    );
  const runner = (x, look, pelt) =>
    posed({
      at: [x, 344],
      size: 1,
      look,
      ...RUNNING,
      skin: CLAY,
      pelt,
      arms: [
        [
          [16, -40],
          [26, -58],
        ],
        [
          [-8, -42],
          [-14, -60],
        ],
      ],
    });
  const cloud = [
    [120, 40, 50, 28],
    [184, 24, 66, 34],
    [250, 34, 60, 36],
    [350, 30, 70, 36],
    [424, 26, 62, 34],
    [488, 44, 48, 26],
  ];
  return (
    spray(300, 110, 280, 170, "#c2662f", 0.75) +
    farHerd(
      [
        ["stag", 60, 262, 0.24, -1],
        ["stag", 548, 258, 0.24],
      ],
      CLAY,
      0.55,
    ) +
    pigment(
      cloud
        .map(([x, y, rx, ry]) =>
          shaded(oval(x, y, rx, ry, SOOT), spray(x, y + ry, rx, ry * 0.7, RUST, 0.55)),
        )
        .join("") +
        limbs(
          [
            [
              [286, 160, 50],
              [270, 100, 36],
              [206, 66, 22],
              [152, 88, 7],
            ],
            [
              [314, 160, 50],
              [332, 100, 36],
              [396, 66, 22],
              [448, 90, 7],
            ],
            [
              [292, 160, 44],
              [272, 90, 34],
              [246, 36, 10],
            ],
            [
              [308, 160, 44],
              [330, 90, 34],
              [358, 34, 10],
            ],
            [
              [300, 170, 66],
              [300, 100, 54],
              [302, 16, 14],
            ],
          ],
          RED_OCHRE,
        ) +
        limbs(
          [
            [
              [300, 170, 36],
              [300, 110, 26],
              [302, 56, 6],
            ],
            [
              [290, 160, 20],
              [270, 110, 14],
              [232, 84, 5],
            ],
            [
              [310, 160, 20],
              [332, 110, 14],
              [370, 84, 5],
            ],
          ],
          BRIGHT,
        ) +
        patch(
          "M238 158C258 146 342 146 364 158 398 230 440 320 520 420H80C160 320 204 230 238 158Z",
          COAL,
          spray(230, 260, 60, 130, EARTH, 0.9),
        ) +
        limbs(
          [
            [
              [300, 158, 50],
              [304, 230, 30],
              [290, 310, 32],
              [306, 420, 48],
            ],
            [
              [262, 160, 24],
              [226, 240, 19],
              [176, 330, 24],
              [130, 420, 34],
            ],
            [
              [340, 160, 24],
              [376, 240, 19],
              [420, 320, 24],
              [476, 420, 34],
            ],
          ],
          RED_OCHRE,
        ) +
        limbs(
          [
            [
              [300, 160, 24],
              [304, 230, 12],
              [290, 310, 13],
              [304, 420, 20],
            ],
            [
              [262, 164, 10],
              [226, 240, 7],
              [176, 330, 9],
              [134, 420, 14],
            ],
            [
              [340, 164, 10],
              [376, 240, 7],
              [420, 320, 9],
              [472, 420, 14],
            ],
          ],
          OCHRE,
        ) +
        bomb(130, 130, 1.2) +
        bomb(90, 200, 0.9) +
        bomb(196, 128, 0.8) +
        bomb(476, 126, 1.2) +
        bomb(516, 196, 0.9) +
        bomb(412, 124, 0.8) +
        runner(66, -1, CREAM) +
        runner(540, 1, CREAM) +
        runner(120, -1, RED_OCHRE),
    ) +
    fineLines(
      dots(tufts(14, 34, 180, 10, 240, 120, 0, 0), 3.6, STRAW) +
        stroke(
          "M250 200C240 230 226 260 210 280M352 210C362 240 380 270 396 292M250 330 238 370M352 330 370 380",
          4,
          EARTH,
        ),
    )
  );
};

export const TECHS = {
  "Food Chopping": { seed: 148, draw: slicedRoots },
  "Chopping Tool": { seed: 149, draw: cobbleChopper },
  "Volcanic Rock": { seed: 150, draw: eruption },
};
