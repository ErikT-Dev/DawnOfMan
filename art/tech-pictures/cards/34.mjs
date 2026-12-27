import { villager } from "../background.mjs";
import { scallop } from "../crafts.mjs";
import { flame } from "../fire_and_stones.mjs";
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
  strokes,
  fineLines,
} from "../paint.mjs";
import { limb, limbs, placed } from "../shapes.mjs";

const warriorFace = () => {
  const finger = (points) =>
    limb(
      points.map(([x, y, width]) => [x, y, width + 7]),
      "#1c0a06",
    ) + limb(points, "#a4482a");
  const teeth = Array.from({ length: 8 }, (unused, k) => [208 + k * 20, k]);
  return (
    spray(280, 200, 330, 230, "#e8a050", 0.6) +
    pigment(
      fill("M84 408C70 250 90 90 170 36 230 0 330 0 392 36 474 90 490 250 474 408Z", COAL) +
        shaded(
          fill(
            "M144 190C140 100 190 58 280 58S420 100 416 190C416 270 384 340 340 390L320 408H240L220 390C176 340 144 270 144 190Z",
            "#d8843f",
          ),
          spray(280, 90, 110, 50, "#f8c888", 0.9) +
            spray(160, 300, 60, 110, "#7a2c12", 0.8) +
            spray(400, 300, 60, 110, "#7a2c12", 0.8) +
            fill("M130 138H430V206H130Z", COAL) +
            fill("M130 222C220 214 340 214 430 222V252C340 246 220 246 130 252Z", CREAM) +
            fill("M130 262H430V288H130Z", "#a41e10"),
        ) +
        fill("M262 170 298 170 316 262C300 278 260 278 244 262Z", "#c2703a") +
        fill("M264 206H296L300 222H260Z", "#c2703a") +
        fill("M256 224H304L308 248H252Z", CREAM) +
        fill(
          "M168 172C188 150 224 158 246 186 220 196 186 194 168 172ZM392 172C372 150 336 158 314 186 340 196 374 194 392 172Z",
          CREAM,
        ) +
        oval(216, 176, 13, 13, "#a41e10") +
        oval(344, 176, 13, 13, "#a41e10") +
        limb(
          [
            [150, 124, 12],
            [200, 130, 17],
            [256, 160, 13],
          ],
          COAL,
        ) +
        limb(
          [
            [410, 124, 12],
            [360, 130, 17],
            [304, 160, 13],
          ],
          COAL,
        ) +
        fill(
          "M188 306C230 290 330 290 372 306 382 330 366 366 340 370 300 360 260 360 220 370 194 366 178 330 188 306Z",
          "#3a0a06",
        ) +
        teeth
          .map(
            ([x]) =>
              fill(`M${x - 7} 302H${x + 9}L${x + 6} 324H${x - 4}Z`, CREAM) +
              fill(`M${x - 5} 338H${x + 7}L${x + 8} 358H${x - 7}Z`, CREAM),
          )
          .join("") +
        fill("M202 300 220 300 212 336ZM342 300 360 300 350 336Z", CREAM) +
        finger([
          [650, 330, 50],
          [560, 316, 42],
          [500, 290, 34],
        ]) +
        finger([
          [640, 270, 46],
          [540, 262, 38],
          [462, 250, 28],
        ]) +
        finger([
          [640, 220, 46],
          [540, 216, 38],
          [452, 228, 27],
        ]) +
        finger([
          [640, 176, 40],
          [570, 170, 32],
          [512, 176, 26],
        ]) +
        oval(446, 230, 15, 13, CREAM) +
        oval(456, 250, 15, 12, CREAM),
    ) +
    fineLines(
      dots(
        [
          [216, 176],
          [344, 176],
        ],
        6,
        COAL,
      ) +
        stroke("M264 268C272 260 276 262 280 266 284 262 288 260 296 268", 4, "#5a1a0c") +
        stroke("M268 134 274 154M292 134 286 154", 5, "#7a2c12") +
        strokes(tufts(4, 26, 96, 60, 50, 330, 4, 28), 3, "#6a4a34") +
        strokes(tufts(14, 22, 424, 60, 34, 90, 4, 28), 3, "#6a4a34") +
        dots(
          [
            [196, 100],
            [224, 88],
            [252, 80],
            [280, 77],
            [308, 80],
            [336, 88],
            [364, 100],
          ],
          5.4,
          CREAM,
        ) +
        stroke("M476 226 540 216M486 250 548 260", 2.8, "#e8a070"),
    )
  );
};

const herdOnTheWall = () => {
  const bull = (x, y, size, colour, dark, flip = 1) =>
    placed(
      x,
      y,
      size,
      0,
      stroke("M-124-30C-150-20-140 30-150 70", 8, dark) +
        limbs(
          [
            [
              [-100, 20, 40],
              [-112, 64, 22],
              [-104, 118, 12],
            ],
            [
              [-70, 24, 36],
              [-66, 70, 20],
              [-74, 120, 12],
            ],
            [
              [48, 20, 36],
              [58, 70, 20],
              [48, 122, 12],
            ],
            [
              [78, 10, 32],
              [100, 56, 18],
              [116, 104, 11],
            ],
          ],
          dark,
        ) +
        limb(
          [
            [96, -62, 17],
            [104, -104, 13],
            [146, -118, 9],
            [160, -146, 4],
          ],
          dark,
        ) +
        limb(
          [
            [114, -58, 17],
            [138, -90, 13],
            [178, -92, 9],
            [198, -118, 4],
          ],
          dark,
        ) +
        shaded(
          fill(
            "M-134-14C-130-58-80-68-30-62 6-92 60-92 86-62 104-70 124-68 132-54L160-8C172 0 170 22 154 22L134 20C120 14 114 10 108 12 100 26 92 38 66 42 26 52-40 48-78 42-112 42-138 22-134-14Z",
            colour,
            `stroke="${dark}" stroke-width="8"`,
          ),
          spray(-20, -70, 130, 40, "#1c0c08", 0.55) + spray(-20, 40, 100, 24, "#f0d8b0", 0.6),
        ) +
        fill("M104-52C96-68 84-74 78-70 82-58 92-50 104-52Z", dark) +
        dots([[132, -34]], 5.5, dark) +
        oval(156, 8, 5, 4, dark),
      flip,
    );
  const lamp = (x) =>
    fill(`M${x - 18} 372H${x + 18}L${x + 12} 388H${x - 12}Z`, "#4a3a30") +
    flame(x, 374, 0.26, "#b5452a", "#e8963a", "#f8e4a0");
  return (
    spray(130, 340, 170, 120, "#f0a850", 0.8) +
    spray(470, 350, 160, 110, "#f0a850", 0.75) +
    spray(300, 170, 320, 160, "#e8c890", 0.6) +
    hand(48, 48, 0.56, -10, "#8c2a17") +
    hand(120, 40, 0.5, 6, "#8c2a17") +
    hand(556, 330, 0.5, 12, "#8c2a17") +
    pigment(
      bull(420, 122, 0.8, "#c98a2e", "#3a1a10") +
        bull(160, 132, 0.8, "#8c3a1a", "#2a100a") +
        bull(394, 258, 0.92, "#2a1a14", "#120a08") +
        bull(136, 272, 0.86, "#c2682e", "#2a100a") +
        lamp(74) +
        lamp(478),
    ) +
    fineLines(
      villager(
        520,
        366,
        0.92,
        "#5a1f10",
        "#d8963a",
        -1,
        stroke("M-7-30-13-16-9-4M9-30 24-44 38-56", 5, "#5a1f10"),
      ) + stroke("M270 366H330M280 354V378M300 354V378M320 354V378", 4, "#8c2a17"),
    )
  );
};

const shellBowls = () => {
  const bowls = [
    [150, 112, 1.02, -8, "#c22c14", "#f07850"],
    [446, 108, 1.02, 8, "#17100c", "#5a4a44"],
    [150, 304, 1.02, 6, "#f8f2e2", "#ffffff"],
    [448, 304, 1.02, -6, "#e8a41c", "#fbe070"],
  ];
  const shells = bowls.map(([x, y, size, turn]) => scallop(x, y, size, turn, "#7a4634", "#efe3c8"));
  const brush = (x, y, turn, colour) =>
    placed(
      x,
      y,
      1,
      turn,
      limb(
        [
          [0, 74, 9],
          [0, -30, 11],
        ],
        "#4a2414",
      ) +
        fill("M-11-28H11L6-50 0-76-6-50Z", colour) +
        stroke("M-9-26H9", 6, CREAM),
    );
  const lump = (x, y, colour) =>
    fill(
      `M${x - 18} ${y + 8}L${x - 12} ${y - 12} ${x + 6} ${y - 16} ${x + 20} ${y - 2} ${x + 12} ${y + 14}Z`,
      colour,
    );
  return (
    spray(300, 204, 310, 200, "#f8e8b8", 0.7) +
    pigment(
      stroke("M268 366C290 350 310 380 342 362", 15, "#c22c14") +
        stroke("M264 28C290 16 310 44 340 28", 15, "#17100c") +
        shells.map(({ paint }) => paint).join("") +
        brush(276, 214, -28, "#c22c14") +
        brush(330, 210, 24, "#17100c") +
        lump(300, 100, "#a42a16") +
        lump(262, 124, "#d8963a") +
        lump(330, 132, "#a42a16") +
        lump(302, 316, "#2a1a14") +
        lump(270, 330, "#d8963a") +
        lump(336, 326, "#f8f2e2"),
    ) +
    fineLines(
      shells.map(({ lines }) => lines).join("") +
        bowls
          .map(([x, y, size, turn, colour, light]) =>
            shaded(
              oval(x, y - 10, 62 * size, 45 * size, colour),
              spray(x - 20, y - 26, 34, 18, light, 0.9),
            ),
          )
          .join("") +
        dots(
          tufts(6, 26, 240, 70, 120, 280, 0, 0).map(([x, y]) => [x, y]),
          3.4,
          "#8c2a17",
        ) +
        dots(
          [
            [28, 210],
            [44, 200],
            [60, 212],
            [560, 206],
            [576, 196],
            [544, 198],
          ],
          5,
          "#8c2a17",
        ),
    )
  );
};

export const TECHS = {
  "War Paintings": { seed: 97, draw: warriorFace },
  "Cave Paintings": { seed: 98, draw: herdOnTheWall },
  Paint: { seed: 99, draw: shellBowls },
};
