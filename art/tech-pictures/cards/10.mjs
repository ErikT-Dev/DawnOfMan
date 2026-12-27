import { ground, stagAt, bison, villager } from "../background.mjs";
import { painted, lined } from "../figures.mjs";
import { stone } from "../fire_and_stones.mjs";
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
  COAL,
  CREAM,
  BLOOD,
  strokes,
  fineLines,
} from "../paint.mjs";
import { shape, limb, limbs, placed, around } from "../shapes.mjs";

const fullNiche = () => {
  const niche = fill(
    "M50 408C40 300 44 150 90 84 140 26 230 14 310 16 400 14 480 34 520 92 560 160 560 300 552 408Z",
    "#17100c",
  );
  const gourd = (x, y, size, colour) =>
    placed(
      x,
      y,
      size,
      0,
      fill(
        "M-9-62C-14-40-22-34-22-20-20-8-42 4-42 32-40 60-20 66 0 66 20 66 40 60 42 32 42 4 20-8 22-20 22-34 14-40 9-62Z",
        colour,
      ) +
        limb(
          [
            [0, -58, 14],
            [8, -76, 9],
          ],
          "#6a3018",
        ),
    );
  const bundle = (x, y, size, colour) =>
    placed(
      x,
      y,
      size,
      0,
      fill(
        "M-46 34C-62 10-50-22-22-26L-34-52-10-44 0-56 12-44 34-50 22-26C50-22 62 10 46 34 20 44-20 44-46 34Z",
        colour,
      ) + stroke("M-22-24Q0-14 22-24", 8, BLOOD),
    );
  const strips = [150, 186, 222, 366, 402, 438]
    .map((x, k) =>
      limb(
        [
          [x, 74, 15],
          [x + (k % 2 === 0 ? 5 : -4), 112, 20],
          [x - 2, 146 + (k % 3) * 9, 11],
        ],
        k % 2 === 0 ? "#c2482a" : "#9a3018",
      ),
    )
    .join("");
  const shelf = (y, from, to) =>
    stroke(`M${from} ${y}C${from + 120} ${y - 5} ${to - 120} ${y + 5} ${to} ${y}`, 14, "#c89a5a");
  return (
    spray(300, 220, 330, 240, "#e0a060", 0.6) +
    hand(28, 70, 0.56, -12, "#8c2a17") +
    pigment(
      niche +
        stroke("M98 74C200 62 400 62 502 74", 9, "#c89a5a") +
        strips +
        shelf(254, 66, 546) +
        shelf(378, 60, 552) +
        shaded(gourd(118, 186, 0.92, "#e0a848"), spray(140, 210, 40, 60, "#8a4a1e", 0.8)) +
        shaded(bundle(232, 210, 1, CREAM), spray(250, 236, 60, 24, "#a4683a", 0.8)) +
        shaded(gourd(352, 192, 0.84, "#c8742e"), spray(372, 214, 40, 60, "#5a2412", 0.8)) +
        shaded(bundle(462, 212, 0.96, "#e0b468"), spray(480, 236, 60, 24, "#8a4a1e", 0.8)) +
        shaded(bundle(126, 334, 0.98, "#c8742e"), spray(140, 360, 60, 24, "#5a2412", 0.8)) +
        shaded(gourd(242, 314, 0.86, CREAM), spray(262, 336, 40, 60, "#a4683a", 0.8)) +
        shaded(bundle(360, 334, 1, "#e0a848"), spray(376, 360, 60, 24, "#8a4a1e", 0.8)) +
        shaded(gourd(478, 312, 0.9, "#c2482a"), spray(498, 336, 40, 60, "#4a160a", 0.8)) +
        oval(306, 240, 9, 6, "#a4683a"),
    ) +
    fineLines(
      villager(572, 366, 0.9, "#4a2010", "#e0b468", -1) +
        stroke(
          "M88 210Q118 222 148 210M86 196Q118 208 150 196M324 212Q352 222 380 212",
          4.4,
          "#6a3018",
        ) +
        stroke("M210 342Q242 354 274 342M214 326Q242 336 270 326", 4.4, BLOOD) +
        dots(around(7, 478, 342, 26, 9), 4.4, CREAM) +
        strokes(tufts(5, 14, 194, 200, 70, 34, 4, 12), 3, "#8a4a1e") +
        strokes(tufts(6, 14, 430, 202, 60, 34, 4, 12), 3, "#6a3018") +
        strokes(tufts(7, 14, 92, 326, 64, 32, 4, 12), 3, "#4a1c10") +
        strokes(tufts(8, 14, 326, 326, 64, 32, 4, 12), 3, "#6a3018") +
        stroke(
          "M142 100 160 96M178 108 196 104M214 98 232 96M358 104 376 100M394 98 412 96M430 106 448 102",
          3,
          CREAM,
        ) +
        limb(
          [
            [296, 398, 15],
            [316, 394, 19],
            [334, 398, 9],
          ],
          "#d8b48a",
        ) +
        stroke("M296 398Q276 404 262 394", 3, "#d8b48a") +
        dots([[330, 396]], 2.4, COAL) +
        dots(around(26, 300, 230, 282, 222, Math.PI * 1.08, Math.PI * 1.92), 4, "#8c2a17"),
    )
  );
};

const boneBreaker = () => {
  const bone =
    limb(
      [
        [66, 366, 66],
        [160, 336, 46],
        [300, 300, 42],
        [440, 262, 48],
        [540, 226, 70],
      ],
      CREAM,
    ) +
    oval(56, 346, 32, 25, CREAM) +
    oval(82, 388, 32, 24, CREAM) +
    oval(536, 200, 34, 27, CREAM) +
    oval(562, 244, 34, 27, CREAM);
  const cobble = fill(
    "M196 176C216 140 280 122 334 138 374 154 384 200 362 236 330 268 266 280 226 262 190 244 180 208 196 176Z",
    "#8a8074",
  );
  const forearm = limbs(
    [
      [
        [560, -60, 128],
        [470, 24, 104],
        [386, 98, 88],
      ],
      [
        [400, 84, 92],
        [350, 124, 100],
        [318, 140, 84],
      ],
    ],
    "#b8502a",
  );
  const grip = limbs(
    [
      [
        [380, 134, 38],
        [374, 180, 36],
        [342, 214, 28],
      ],
      [
        [346, 130, 38],
        [330, 178, 36],
        [306, 212, 28],
      ],
      [
        [308, 130, 37],
        [288, 172, 34],
        [270, 204, 27],
      ],
      [
        [278, 128, 34],
        [250, 160, 31],
        [236, 188, 25],
      ],
    ],
    "#cc6236",
  );
  const splinter = (x, y, size, turn) =>
    placed(x, y, size, turn, fill("M-7 30-10-8 2-34 9-4 5 28Z", CREAM));
  return (
    spray(300, 270, 250, 170, "#c9862e", 0.85) +
    `<g opacity=".6">${fineLines(bison(74, 60, 0.62, "#c07a44", "#2a1710") + stagAt(180, 64, 0.2, "#c9a67a"))}</g>` +
    hand(60, 190, 0.62, -12, "#c2562f") +
    pigment(
      ground(398, "#a87a4a") +
        shaded(
          bone,
          spray(320, 340, 260, 40, "#8a5a34", 0.85) + spray(300, 270, 60, 50, "#a4481f", 0.6),
        ) +
        fill(
          "M236 300 254 330 272 306 288 336 306 300 326 326 338 292 360 312 372 268 340 262 312 276 284 268 256 288Z",
          "#8c2a17",
        ) +
        shaded(
          cobble,
          spray(250, 160, 70, 40, "#d8cdb8", 0.9) + spray(320, 260, 80, 30, "#2a1a12", 0.8),
        ) +
        shaded(
          forearm,
          spray(420, 40, 80, 60, "#e08a50", 0.7) + spray(560, 40, 60, 90, "#5a1f10", 0.7),
        ) +
        grip +
        splinter(196, 286, 1, -60) +
        splinter(160, 240, 0.8, -40) +
        splinter(214, 226, 0.6, -20) +
        splinter(410, 220, 0.9, 40) +
        splinter(450, 176, 0.7, 60) +
        splinter(128, 290, 0.6, -80) +
        splinter(240, 372, 0.7, 110) +
        splinter(400, 340, 0.8, 80),
    ) +
    fineLines(
      stroke("M334 204 342 218M298 202 306 216M262 194 270 208M230 178 236 192", 7, "#f0d8b0") +
        stroke("M366 116 356 150M330 116 320 146M294 118 284 144", 3.4, "#5a1c0e") +
        stroke("M448-6 508 56M436 6 494 70M424 20 480 84", 6, CREAM) +
        dots(
          [
            [470, -4],
            [486, 14],
            [502, 32],
          ],
          6,
          COAL,
        ) +
        stroke("M240 292 196 312M372 262 428 250M210 296 180 330", 4, COAL) +
        dots(
          [
            [270, 300],
            [300, 296],
            [330, 288],
            [352, 280],
          ],
          6,
          "#d87a54",
        ) +
        stroke("M176 196 150 178M186 172 166 146M396 236 424 240", 5, "#e8c078") +
        villager(540, 372, 0.9, "#a4683a", "#6a4630", -1) +
        strokes(tufts(9, 40, 10, 394, 580, 10, 1, -14), 2.6, "#d8a04c"),
    )
  );
};

const openWalnut = () => {
  const halfShell = (x, turn, flip) => {
    const shell = shape([
      [0, -122],
      [70, -98],
      [108, -30],
      [100, 52],
      [52, 108],
      [0, 124],
      [-52, 108],
      [-100, 52],
      [-108, -30],
      [-70, -98],
    ]);
    const lobe =
      "M-6-86C-30-100-54-80-52-60-78-54-84-26-68-12-88 6-80 38-58 42-58 68-28 84-6 70ZM6-86C30-100 54-80 52-60 78-54 84-26 68-12 88 6 80 38 58 42 58 68 28 84 6 70Z";
    return {
      paint: placed(
        x,
        206,
        1.12,
        turn,
        shaded(fill(shell, "#4a1e10"), spray(-60, -60, 60, 80, "#a4562c", 0.9)) +
          `<g transform="scale(.83)">${fill(shell, "#17100c")}</g>` +
          shaded(fill(lobe, "#efd4a4"), spray(0, 60, 90, 50, "#b8702e", 0.9)),
        flip,
      ),
      lines: placed(
        x,
        206,
        1.12,
        turn,
        stroke(
          "M-20-76C-36-60-18-46-32-32-52-28-42-8-26-6-44 10-34 28-22 26-34 44-20 56-14 54M20-76C36-60 18-46 32-32 52-28 42-8 26-6 44 10 34 28 22 26 34 44 20 56 14 54M-64-40-48-44M64-40 48-44M-66 18-50 14M66 18 50 14",
          5,
          "#7a3a16",
        ) +
          stroke("M0-84V70", 5, "#4a1e10") +
          strokes(
            around(16, 0, 0, 98, 110).map(([px, py]) => [px, py, px * 0.05, py * 0.05]),
            4,
            "#d88a4e",
          ),
        flip,
      ),
    };
  };
  const halves = [halfShell(168, -9, 1), halfShell(428, 9, -1)];
  const squirrel =
    limb(
      [
        [532, 362, 22],
        [570, 352, 34],
        [572, 314, 34],
        [548, 298, 18],
      ],
      "#8c2f18",
    ) +
    oval(520, 360, 22, 27, "#a43c1e") +
    oval(502, 332, 17, 14, "#a43c1e") +
    fill("M506 322 510 306 518 322Z", "#a43c1e") +
    oval(490, 356, 9, 9, "#4a1e10");
  const nut = (x, y, size) =>
    stone(x, y, 19 * size, 21 * size, "#7a3a16", "#d88a4e") +
    fill(
      `M${x - 20 * size} ${y - 4 * size}A${20 * size} ${20 * size} 0 0 1 ${x + 20 * size} ${y - 4 * size}Z`,
      "#2e160e",
    );
  return (
    spray(300, 200, 300, 200, "#f0cc80", 0.8) +
    `<g opacity=".7">${fineLines(bison(300, 40, 0.5, "#7a3a20", "#2a140c") + stagAt(214, 44, 0.15, "#7a3a20") + stagAt(386, 44, 0.15, "#7a3a20", -1))}</g>` +
    pigment(
      ground(394, "#6a3018") +
        painted(halves) +
        nut(60, 372, 1) +
        nut(106, 378, 0.86) +
        nut(288, 372, 0.9) +
        nut(334, 378, 0.8) +
        squirrel,
    ) +
    fineLines(
      lined(halves) +
        oval(498, 330, 4, 3.6, CREAM) +
        dots([[497, 330]], 2, COAL) +
        dots(
          [
            [296, 120],
            [304, 150],
            [292, 180],
            [306, 212],
            [294, 244],
            [302, 276],
          ],
          6,
          BLOOD,
        ) +
        fill(
          "M176 372 190 356 204 368 196 382ZM214 384 226 374 238 386ZM392 380 404 364 420 376ZM432 388 444 378 452 390Z",
          "#4a1e10",
        ) +
        strokes(tufts(9, 50, 10, 392, 580, 12, 1, -14), 2.8, "#4a2010"),
    )
  );
};

export const TECHS = {
  "Storing Food": { seed: 33, draw: fullNiche },
  "Using Tools": { seed: 34, draw: boneBreaker },
  "Nut Eating": { seed: 35, draw: openWalnut },
};
