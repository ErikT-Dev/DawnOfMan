import { bison, ground, stagAt } from "../background.mjs";
import { person } from "../figures.mjs";
import { stone } from "../fire_and_stones.mjs";
import { tufts } from "../fur.mjs";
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
import { BLOOD, BONE, COAL, CREAM, HIDE, RUST, SOOT, STRAW } from "../palette.mjs";
import { farHerd, grass, patch } from "../patches.mjs";
import { around, limb, limbs, placed, within } from "../shapes.mjs";

const flakedAxe = () => {
  const DROP =
    "M300 18C344 66 428 190 432 272 434 348 374 396 300 396S166 348 168 272C172 190 256 66 300 18Z";
  const scars = [
    ["M300 20C318 60 326 120 306 176 280 160 262 110 270 66Z", "#8a7a6c"],
    ["M300 20C330 50 366 104 384 146 356 160 322 130 312 96Z", "#4a3e36"],
    ["M268 66C268 110 280 160 252 186 226 180 212 164 218 142 230 112 248 84 268 66Z", "#2a211c"],
    [
      "M388 150C410 186 426 222 430 256 396 262 352 230 336 186 350 164 368 152 388 150Z",
      "#9a8a7a",
    ],
    [
      "M212 154C224 186 244 210 236 244 210 262 184 256 170 250 174 218 190 186 212 154Z",
      "#6a5a50",
    ],
    [
      "M308 178C340 194 356 232 340 276 310 296 268 280 254 246 254 212 280 184 308 178Z",
      "#3a302a",
    ],
    [
      "M432 268C434 312 412 346 384 366 350 352 338 312 352 274 380 256 410 256 432 268Z",
      "#4a3e36",
    ],
    [
      "M168 262C190 264 222 262 240 276 252 312 240 346 214 366 184 344 168 312 168 262Z",
      "#8a7a6c",
    ],
    [
      "M256 276C290 290 326 292 344 304 346 340 330 366 304 376 268 372 246 344 248 310Z",
      "#6a5a50",
    ],
  ];
  const brother = (x, y, size, turn, dark, light) =>
    placed(
      x,
      y,
      size,
      turn,
      patch(
        "M0-52C16-30 38 0 38 22 36 46 18 52 0 52S-36 46-38 22C-38 0-16-30 0-52Z",
        dark,
        spray(-14, 6, 24, 40, light, 0.9),
      ) +
        strokes(
          [
            [-14, -14, 8, 26],
            [8, -8, 10, 22],
            [-6, 18, 12, 22],
          ],
          5,
          STRAW,
        ),
    );
  const drop = fill(DROP, "#5a4c42");
  return (
    spray(300, 220, 280, 230, "#f0c890", 0.8) +
    farHerd([
      ["bison", 70, 56, 0.56],
      ["stag", 540, 60, 0.24, -1],
    ]) +
    hand(150, 74, 0.5, -10, BLOOD) +
    hand(456, 74, 0.5, 10, BLOOD) +
    pigment(
      drop +
        within(
          drop,
          scars.map(([outline, colour]) => patch(outline, colour, "")).join("") +
            spray(200, 210, 60, 150, CREAM, 0.35) +
            spray(420, 330, 90, 120, COAL, 0.6) +
            fill("M150 368C200 352 240 380 290 368S390 372 450 352V410H150Z", BONE),
        ) +
        brother(76, 176, 1, -12, BLOOD, RUST) +
        brother(80, 318, 1.06, 8, COAL, "#7a6656") +
        brother(522, 176, 1, 12, COAL, "#7a6656") +
        brother(520, 318, 1.06, -8, BLOOD, RUST),
    ) +
    fineLines(
      stroke(
        "M286 74Q276 112 292 142M298 82Q290 112 302 136M334 82Q344 106 362 122M242 112Q236 140 246 160M368 186Q384 214 408 228M358 200Q372 224 392 240M194 206Q206 220 206 238M288 208Q272 226 278 250M306 208Q292 228 300 256M366 300Q362 324 378 342M384 294Q380 320 394 336M200 288Q190 312 206 334M218 290Q210 314 222 334M276 306Q264 326 280 346M298 308Q288 330 302 350",
        4,
        BONE,
      ) +
        dots(
          [
            [214, 384],
            [246, 388],
            [284, 380],
            [318, 390],
            [352, 384],
            [384, 372],
          ],
          4.4,
          HIDE,
        ) +
        grass(5, 402, SOOT),
    )
  );
};

const strikingKnapper = () => {
  const knapper = person({
    size: 1.4,
    skin: "#7a2614",
    light: "#d8784a",
    pelt: COAL,
    hip: [128, 290],
    chest: [170, 194],
    head: [226, 148],
    turn: 24,
    arms: [
      [
        [206, 262],
        [270, 270],
      ],
      [
        [116, 108],
        [214, 56],
      ],
    ],
    legs: [
      [
        [262, 290],
        [246, 376],
        [286, 386],
      ],
      [
        [242, 318],
        [222, 382],
        [262, 392],
      ],
    ],
    skirt: 0.7,
  });
  const flakes = Array.from({ length: 17 }, (unused, k) => {
    const angle = -1.12 + (k % 9) * 0.155;
    const reach = 90 + (k % 4) * 58 + (k > 8 ? 36 : 0);
    return placed(
      316 + Math.cos(angle) * reach,
      262 + Math.sin(angle) * reach * 0.94,
      0.8 + (k % 3) * 0.28,
      (angle * 180) / Math.PI + (k % 5) * 14 - 28,
      fill("M-30 4C-14-13 14-15 32-3 14 0-4 11-30 4Z", k % 3 === 0 ? BLOOD : COAL),
    );
  });
  return (
    spray(330, 240, 260, 200, "#f4dca0", 0.85) +
    hand(48, 80, 0.56, -10, "#93301b") +
    hand(556, 60, 0.52, 10, "#93301b") +
    pigment(
      ground(396, "#5a2a18") +
        stone(110, 362, 78, 40, "#6a5444", "#c8b090") +
        knapper.paint +
        shaded(
          fill("M268 254 310 240 344 262 346 300 312 324 272 312 256 282Z", COAL),
          spray(290, 262, 40, 30, "#8a7a6c", 0.9),
        ) +
        stone(238, 54, 32, 27, "#8a6a50", "#e8d0b0") +
        limbs(
          [
            [
              [206, 48, 16],
              [222, 38, 17],
              [238, 34, 13],
            ],
            [
              [206, 62, 16],
              [224, 62, 17],
              [242, 58, 13],
            ],
            [
              [262, 282, 17],
              [280, 290, 17],
              [292, 288, 13],
            ],
          ],
          "#7a2614",
        ) +
        flakes.join("") +
        [
          [330, 390],
          [372, 384],
          [404, 392],
          [452, 386],
          [498, 392],
          [540, 384],
        ]
          .map(([x, y], k) =>
            placed(
              x,
              y,
              0.8,
              k * 40,
              fill("M-30 4C-14-13 14-15 32-3 14 0-4 11-30 4Z", k % 2 === 0 ? COAL : BLOOD),
            ),
          )
          .join(""),
    ) +
    fineLines(
      knapper.lines +
        stroke("M310 242 300 280 344 264M300 280 312 322M300 280 260 282", 3.8, "#d8c8b4") +
        stroke("M276 84Q302 122 308 176M298 78Q326 122 328 182", 5, "#8c2a17") +
        strokes(tufts(9, 40, 300, 392, 290, 12, 1, -12), 2.6, "#5a2a18"),
    )
  );
};

const grippedCobble = () => {
  const cracks = around(9, 214, 300, 1, 1, 0.2).map(([x, y], k) => {
    const [dx, dy] = [x - 214, y - 300];
    const long = 96 + (k % 3) * 34;
    return `M214 300L${214 + dx * long * 0.5 - dy * 14} ${300 + dy * long * 0.42 + dx * 12}L${214 + dx * long} ${300 + dy * long * 0.8}`;
  });
  const finger = (points) =>
    limb(
      points.map(([x, y, width]) => [x, y, width + 7]),
      "#2a0f08",
    ) + limb(points, "#c2562f");
  return (
    spray(240, 280, 300, 190, "#d89048", 0.8) +
    `<g opacity=".65">${fineLines(bison(70, 60, 0.6, "#c08a5a", "#2a1a12") + stagAt(150, 62, 0.22, "#c9a67a"))}</g>` +
    hand(556, 330, 0.56, 10, "#c2562f") +
    pigment(
      shaded(
        fill("M40 330 96 262 206 246 330 262 396 312 408 408H20Z", "#2a201b"),
        spray(214, 290, 170, 60, "#8a7a6c", 0.7),
      ) +
        limb(
          [
            [640, -30, 130],
            [540, 60, 104],
            [452, 116, 92],
          ],
          "#c2562f",
        ) +
        oval(424, 126, 70, 62, "#c2562f") +
        shaded(
          oval(330, 196, 106, 92, "#c8bca8"),
          spray(290, 150, 90, 70, "#fbf4e4", 0.9) + spray(380, 270, 90, 60, "#5a4a3c", 0.9),
        ) +
        finger([
          [420, 88, 38],
          [350, 88, 34],
          [282, 122, 28],
        ]) +
        finger([
          [444, 122, 38],
          [372, 122, 34],
          [302, 156, 28],
        ]) +
        finger([
          [452, 158, 38],
          [390, 158, 34],
          [324, 190, 28],
        ]) +
        finger([
          [448, 194, 36],
          [400, 194, 32],
          [352, 220, 25],
        ]) +
        [
          [70, 206, 10],
          [40, 252, 50],
          [120, 176, 80],
          [452, 300, 30],
          [488, 346, 100],
          [28, 176, 130],
          [470, 268, 160],
        ]
          .map(([x, y, turn]) =>
            placed(x, y, 1.05, turn, fill("M-18 6-4-14 20-6 8 14Z", "#8a7a6c")),
          )
          .join(""),
    ) +
    fineLines(
      stroke(cracks.join(""), 6.5, "#f4e0b0") +
        dots(
          tufts(6, 34, 246, 200, 130, 74, 0, 0)
            .filter(([x, y]) => Math.hypot((x - 330) / 94, (y - 196) / 82) < 1)
            .map(([x, y]) => [x, y]),
          4,
          "#6a5a4c",
        ) +
        dots(
          tufts(3, 14, 240, 160, 50, 60, 0, 0)
            .filter(([x, y]) => Math.hypot((x - 330) / 94, (y - 196) / 82) < 1)
            .map(([x, y]) => [x, y]),
          4,
          "#6a5a4c",
        ) +
        stroke("M498 38 542 106M518 22 564 90M540 6 586 72", 7, CREAM),
    )
  );
};

export const TECHS = {
  Handaxe: { seed: 76, draw: flakedAxe },
  Knapping: { seed: 77, draw: strikingKnapper },
  Hammerstone: { seed: 78, draw: grippedCobble },
};
