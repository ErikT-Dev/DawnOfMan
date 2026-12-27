import { rope } from "../crafts.mjs";
import { face, grip } from "../figures.mjs";
import { tufts } from "../fur.mjs";
import {
  stroke,
  fill,
  spray,
  oval,
  hand,
  dots,
  pigment,
  shaded,
  CREAM,
  strokes,
  fineLines,
} from "../paint.mjs";
import { limb, placed } from "../shapes.mjs";

const stoneMace = () => {
  const shaft = [
    [300, 412, 34],
    [300, 240, 28],
    [300, 20, 25],
  ];
  const head = shaded(
    oval(300, 128, 112, 88, "#5a5450"),
    spray(256, 88, 90, 60, "#e8e0d4", 0.95) + spray(350, 180, 90, 60, "#1c1614", 0.8),
  );
  const spare = shaded(
    oval(110, 330, 72, 56, "#6a5f58"),
    spray(84, 304, 60, 40, "#e8e0d4", 0.95) + spray(140, 364, 50, 36, "#1c1614", 0.8),
  );
  return (
    spray(300, 180, 290, 220, "#f8e8b8", 0.75) +
    hand(48, 60, 0.56, -10, "#8c2a17") +
    hand(552, 60, 0.56, 10, "#8c2a17") +
    pigment(
      limb(shaft, "#7a3418") +
        head +
        oval(300, 52, 34, 12, "#1c100c") +
        limb(
          [
            [300, 50, 26],
            [300, 18, 25],
          ],
          "#7a3418",
        ) +
        spare +
        oval(110, 318, 27, 19, "#17100c") +
        limb(
          [
            [490, 150, 9],
            [490, 250, 12],
            [490, 336, 9],
          ],
          "#4a2414",
        ) +
        fill("M480 330H500L490 364Z", "#3a3430") +
        stroke("M420 214C450 176 530 176 566 232", 9, "#4a2414") +
        fill("M424 390C440 352 460 362 490 360S550 356 570 390Z", "#e8c890") +
        oval(490, 146, 20, 11, "#6a5f58"),
    ) +
    fineLines(
      stroke(
        "M420 214C450 236 470 236 482 232C496 230 500 240 486 246C510 250 540 240 566 232",
        3.4,
        CREAM,
      ) +
        stroke(
          "M284 222 318 236M284 236 318 250M284 250 318 264M284 264 318 278M318 222 284 236M318 236 284 250M318 250 284 264M318 264 284 278",
          5,
          CREAM,
        ) +
        stroke("M284 330H317M284 344H317M284 358H317", 5, "#e0a848") +
        dots(
          tufts(5, 26, 214, 70, 170, 116, 0, 0).map(([x, y]) => [x, y]),
          2.6,
          "#2a2220",
        ) +
        dots(
          tufts(7, 24, 430, 364, 130, 30, 0, 0).map(([x, y]) => [x, y]),
          3,
          "#8a5a2c",
        ) +
        stroke("M462 340 446 326M518 340 534 326M466 354 446 350M514 354 536 348", 3.4, "#8c2a17"),
    )
  );
};

const lashedBlade = () => {
  const puller = face({
    at: [466, 128],
    size: 2.5,
    look: -1,
    skin: "#b8502a",
    light: "#f0a060",
    hair: "long",
  });
  const wraps = Array.from({ length: 6 }, (unused, k) => k);
  const fist = grip({
    at: [330, 344],
    size: 0.92,
    turn: 20,
    flip: -1,
    skin: "#b8502a",
    light: "#f0a060",
    elbow: [-260, 30],
  });
  return (
    spray(240, 190, 300, 200, "#c98a4e", 0.75) +
    hand(48, 344, 0.56, -10, "#c2562f") +
    pigment(
      puller.paint +
        placed(
          196,
          176,
          1,
          0,
          shaded(
            fill(
              "M-150-70C-176-20-172 40-140 92-90 70-20 44 84 40L92-28C-20-34-90-50-150-70Z",
              "#8a8078",
            ),
            spray(-110, -20, 80, 70, "#f4ece0", 0.95) + spray(40, 30, 80, 40, "#2a2220", 0.8),
          ),
        ) +
        limb(
          [
            [366, 440, 44],
            [300, 290, 44],
            [262, 210, 48],
          ],
          "#d8963a",
        ) +
        limb(
          [
            [262, 220, 34],
            [230, 150, 28],
            [216, 82, 22],
          ],
          "#d8963a",
        ) +
        limb(
          [
            [266, 220, 30],
            [272, 150, 26],
            [262, 76, 20],
          ],
          "#e8b050",
        ) +
        oval(250, 226, 24, 15, "#2a120a") +
        wraps
          .map((k) =>
            stroke(
              `M${196 + k * 3} ${128 + k * 17}L${300 + k * 1.5} ${140 + k * 17}`,
              9,
              k % 2 === 0 ? "#f4e8cc" : "#c8b088",
            ),
          )
          .join("") +
        stroke("M302 172C330 190 360 190 398 182", 8, "#f4e8cc") +
        fist.paint,
    ) +
    fineLines(
      puller.lines +
        fist.lines +
        stroke("M206 122 304 232M300 122 212 232", 6, "#8c2a17") +
        stroke(
          "M56 122 86 136M44 156 80 164M42 192 78 192M50 228 82 218M94 116 114 146M96 236 118 210",
          4,
          "#4a4440",
        ) +
        dots(
          [
            [214, 100],
            [262, 96],
          ],
          4,
          "#7a3418",
        ) +
        stroke("M286 268 304 306M298 262 314 298", 3, "#8a5418"),
    )
  );
};

const unravellingRope = () => {
  const cord = rope(
    [
      [-20, 420],
      [90, 336],
      [200, 258],
      [318, 190],
    ],
    62,
    "#e8c890",
    "#6a3418",
    2,
  );
  const ends = [
    [380, 26],
    [446, 30],
    [506, 48],
    [556, 80],
    [584, 122],
    [590, 168],
    [572, 214],
    [530, 250],
    [470, 270],
  ];
  const strands = ends.map(([x, y], k) => [
    [270 + k * 1.5, 204 + k * 4, 17],
    [352 + (x - 352) * 0.3, 172 + (y - 172) * 0.24, 11],
    [352 + (x - 352) * 0.72, 172 + (y - 172) * 0.86, 8],
    [x, y, 5],
  ]);
  return (
    spray(300, 210, 320, 210, "#e8a050", 0.4) +
    hand(70, 64, 0.62, -10, "#d8a060") +
    hand(150, 48, 0.5, 8, "#d8a060") +
    pigment(
      strands.map((points, k) => limb(points, ["#f4e4b8", "#d8963a", "#efe3c8"][k % 3])).join("") +
        limb(
          [
            [-20, 420, 76],
            [90, 336, 76],
            [200, 258, 74],
            [306, 197, 60],
          ],
          "#17100c",
        ) +
        cord.paint +
        [
          [386, 372, -12],
          [454, 356, 8],
          [520, 366, -6],
        ]
          .map(([x, y, turn], k) =>
            placed(
              x,
              y,
              1,
              turn,
              fill("M-16-46 14-50 18 40-12 46Z", ["#d8963a", "#5a2a18", "#e8c890"][k]),
            ),
          )
          .join(""),
    ) +
    fineLines(
      cord.lines +
        stroke("M288 170C304 184 318 204 324 226M278 178C294 190 308 210 314 232", 6, "#17100c") +
        stroke(
          "M380 336 384 406M390 332 396 404M450 320 460 392M462 318 470 390M512 330 516 402M524 328 530 400",
          2.8,
          "#17100c",
        ) +
        strokes(tufts(6, 24, 400, 40, 180, 220, 16, -8), 2.6, "#f4e4b8") +
        dots(
          [
            [40, 200],
            [60, 186],
            [82, 176],
            [106, 168],
          ],
          5,
          "#e0a848",
        ),
    )
  );
};

export const TECHS = {
  Stonehead: { seed: 100, draw: stoneMace },
  Hafting: { seed: 101, draw: lashedBlade },
  Fiber: { seed: 102, draw: unravellingRope },
};
