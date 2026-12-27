import { face, person } from "../figures.mjs";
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
import { CLAY, COAL, CREAM, OCHRE, SOOT, STRAW } from "../palette.mjs";
import { farHerd, fist, grass } from "../patches.mjs";
import { limb, limbs, placed } from "../shapes.mjs";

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
  const holding = fist({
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
        holding.paint,
    ) +
    fineLines(
      puller.lines +
        holding.lines +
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
  const thick = [
    [-30, 424, 92],
    [90, 336, 90],
    [200, 254, 84],
    [300, 188, 62],
  ];
  const twists = Array.from({ length: 9 }, (unused, k) => {
    const x = -30 + k * 42;
    const y = 418 - k * 31;
    return [
      [x - 34, y - 18, 8],
      [x + 6, y - 6, 26],
      [x + 34, y + 36, 8],
    ];
  });
  const ends = [
    [360, 20],
    [424, 22],
    [486, 36],
    [544, 60],
    [582, 104],
    [592, 158],
    [576, 212],
    [534, 252],
    [470, 270],
  ];
  const strands = ends.map(([x, y], k) => [
    [270 + k * 2, 202 + k * 4, 22],
    [346 + (x - 346) * 0.3, 168 + (y - 168) * 0.22 + (k % 2) * 6, 15],
    [346 + (x - 346) * 0.72, 168 + (y - 168) * 0.88, 11],
    [x, y, 5],
  ]);
  const maker = person({
    size: 0.86,
    skin: COAL,
    light: "#6a3018",
    pelt: OCHRE,
    hair: "bun",
    look: -1,
    hip: [478, 346],
    chest: [462, 280],
    head: [442, 232],
    arms: [
      [
        [424, 300],
        [384, 270],
      ],
      [
        [416, 322],
        [372, 334],
      ],
    ],
    legs: [
      [
        [410, 356],
        [420, 388],
        [396, 392],
      ],
      [
        [428, 376],
        [492, 390],
        [520, 390],
      ],
    ],
  });
  const body = limb(thick, OCHRE);
  return (
    spray(300, 210, 320, 210, "#c2662f", 0.55) +
    hand(60, 60, 0.6, -10, STRAW) +
    hand(140, 46, 0.5, 8, STRAW) +
    farHerd(
      [
        ["bison", 84, 176, 0.56],
        ["bison", 160, 148, 0.4],
      ],
      CLAY,
      0.55,
    ) +
    pigment(
      strands.map((points, k) => limb(points, [CREAM, OCHRE, STRAW][k % 3])).join("") +
        shaded(
          body,
          limbs(twists, CREAM) +
            spray(120, 400, 200, 60, SOOT, 0.6) +
            spray(300, 250, 60, 40, SOOT, 0.5),
        ) +
        limb(
          [
            [262, 172, 15],
            [292, 200, 17],
            [312, 236, 14],
          ],
          COAL,
        ) +
        limb(
          [
            [374, 334, 9],
            [330, 352, 10],
            [272, 378, 8],
            [210, 392, 6],
          ],
          CREAM,
        ) +
        maker.paint,
    ) +
    fineLines(
      maker.lines +
        strokes(tufts(6, 26, 390, 40, 170, 130, 16, -8), 3.2, STRAW) +
        strokes(
          Array.from({ length: 9 }, (unused, k) => [362 - k * 17, 334 + k * 6, 6, 12]),
          3,
          SOOT,
        ) +
        dots(
          Array.from({ length: 9 }, (unused, k) => [212 + k * 14, 28 + (k % 2) * 10]),
          3.6,
          STRAW,
        ) +
        grass(8, 402, SOOT),
    )
  );
};

export const TECHS = {
  Stonehead: { seed: 100, draw: stoneMace },
  Hafting: { seed: 101, draw: lashedBlade },
  Fiber: { seed: 102, draw: unravellingRope },
};
