import { painted, lined } from "../figures.mjs";
import {
  stroke,
  fill,
  spray,
  oval,
  dots,
  pigment,
  shaded,
  COAL,
  CREAM,
  fineLines,
} from "../paint.mjs";
import { placed, around } from "../shapes.mjs";
import { rimmed, rimmedLimbs, inked, posed, RUNNING } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";
import { ox } from "../beasts.mjs";

const sproutingHands = () => {
  const mother = inPose("front", {
    at: [300, 262],
    size: 0.98,
    skin: "#d88848",
    light: "#fbd090",
    shade: "#a4501c",
    pelt: "#a4281a",
    hair: "long",
    mark: "#8c2a17",
    arms: [
      [
        [-84, -64],
        [-112, -132],
      ],
      [
        [84, -64],
        [112, -132],
      ],
    ],
  });
  const sprout = (x, y, look) =>
    placed(
      x,
      y,
      0.84,
      0,
      rimmed(
        [
          [0, 0, 11],
          [6, -44, 11],
          [-6, -92, 8],
        ],
        "#6a9a30",
        COAL,
        6,
      ) +
        inked("M4-40C30-74 66-76 90-60 74-28 38-22 4-40Z", "#8cc040", "", 7) +
        inked("M0-52C-26-90-60-88-82-72-68-42-36-34 0-52Z", "#6aa030", "", 7) +
        inked("M-6-90C-28-112-22-136-8-150 12-134 16-110-6-90Z", "#a8d050", "", 7),
      look,
    );
  const dancer = (x, look) =>
    posed({
      ...RUNNING,
      at: [x, 350],
      size: 1,
      look,
      skin: "#e8c890",
      pelt: "#a4281a",
      arms: [
        [
          [24, -44],
          [34, -64],
        ],
        [
          [-12, -40],
          [-26, -56],
        ],
      ],
    });
  return (
    spray(300, 220, 260, 230, "#c98a3c", 0.95) +
    pigment(
      dancer(66, 1) +
        dancer(534, -1) +
        dancer(140, 1) +
        dancer(460, -1) +
        sprout(190, 122, -1) +
        sprout(410, 122, 1) +
        mother.paint,
    ) +
    fineLines(mother.lines) +
    pigment(
      shaded(
        oval(300, 246, 66, 66, COAL) + oval(300, 245, 59, 59, "#e09850"),
        spray(282, 222, 44, 40, "#fff0c0", 0.95),
      ),
    ) +
    fineLines(
      stroke("M300 246a8 8 0 1 1-10 8a20 20 0 1 1 28 10a32 32 0 1 1-46-32", 6, "#a4281a") +
        dots(
          [
            ...around(12, 300, 226, 160, 150, 0.5, 2.7),
            [40, 250],
            [70, 220],
            [560, 250],
            [530, 220],
          ],
          6,
          "#f8e0a0",
        ),
    )
  );
};

const strainingOx = () => {
  const puller = ox(230, 232, 1.08, -1, {
    coat: "#f4e6c8",
    light: "#fffaf0",
    shade: "#b89068",
    reach: 0.8,
    patches: oval(-60, 0, 40, 50, "#8c5a38"),
  });
  const driver = inPose("standing", {
    at: [560, 176],
    size: 0.6,
    look: -1,
    skin: "#17100c",
    light: "#8c4a28",
    pelt: "#e8b040",
    hair: "short",
    arms: [
      [
        [36, -90],
        [66, -128],
      ],
      [
        [34, -40],
        [60, -54],
      ],
    ],
  });
  return (
    spray(260, 230, 330, 200, "#d8743c", 0.65) +
    pigment(
      fill("M-10 352C160 340 400 356 612 344V420H-10Z", "#3a160c") +
        driver.paint +
        rimmed(
          [
            [520, 100, 8],
            [440, 60, 7],
            [380, 84, 5],
          ],
          "#e8b040",
          COAL,
          5,
        ) +
        rimmed(
          [
            [122, 200, 11],
            [250, 250, 11],
            [420, 316, 11],
          ],
          "#e8b040",
          COAL,
          6,
        ) +
        inked(
          "M398 262 424 244H580L596 262V336H398Z",
          "#7a6e66",
          spray(450, 270, 90, 40, "#d8ccc0", 0.9),
          11,
        ) +
        rimmed(
          [
            [380, 324, 18],
            [410, 352, 20],
            [604, 352, 20],
          ],
          "#a4602c",
          COAL,
          8,
        ) +
        puller.paint +
        rimmed(
          [
            [110, 236, 20],
            [118, 184, 22],
            [140, 138, 20],
          ],
          "#a4281a",
          COAL,
          8,
        ) +
        rimmed(
          [
            [96, 140, 20],
            [136, 124, 24],
            [176, 140, 20],
          ],
          "#c87838",
          COAL,
          8,
        ),
    ) +
    fineLines(
      puller.lines +
        driver.lines +
        stroke("M398 264H594M440 280 456 300M530 290 552 306", 6, COAL) +
        dots(
          [
            [114, 218],
            [119, 194],
            [130, 166],
          ],
          5,
          "#fbe8b0",
        ) +
        stroke("M26 254Q14 262 20 276M18 236Q2 242 2 258", 6, CREAM) +
        stroke(
          "M330 372a14 14 0 1 0-20-12M370 384a12 12 0 1 0-18-10M284 386a10 10 0 1 0-14-8",
          6,
          "#c88858",
        ),
    )
  );
};

const curlingFurrow = () => {
  const crow = (x, y, size, look) =>
    placed(
      x,
      y,
      size,
      0,
      rimmedLimbs(
        [
          [
            [-46, 12, 12],
            [-10, 2, 34],
            [18, -14, 26],
            [30, -32, 24],
          ],
        ],
        "#17100c",
        "#17100c",
        0,
      ) +
        rimmed(
          [
            [40, -32, 9],
            [58, -26, 4],
          ],
          "#e8b040",
          COAL,
          4,
        ) +
        stroke("M-6 16V38M8 14V38", 5, COAL),
      look,
    );
  const curl = (x, y, size) => ({
    paint: placed(
      x,
      y,
      size,
      0,
      rimmed(
        [
          [-44, 56, 44],
          [-52, 0, 38],
          [-8, -40, 32],
          [38, -12, 26],
          [22, 20, 19],
          [0, 6, 9],
        ],
        "#8c4a24",
        COAL,
        10,
      ),
    ),
    lines: placed(
      x,
      y,
      size,
      0,
      stroke("M-54 30C-58-6-30-40 4-42 24-40 38-28 40-12", 5, "#f0b888"),
    ),
  });
  const curls = [curl(120, 344, 0.9), curl(196, 316, 0.94), curl(272, 290, 1)];
  return (
    spray(330, 170, 300, 190, "#f0b878", 0.7) +
    pigment(
      fill("M-10 400C120 360 260 330 380 310S540 290 612 300V420H-10Z", "#7a3a1c") +
        fill("M-10 420C120 390 260 350 372 318L396 336C280 370 180 400 120 420Z", "#2a0f08") +
        rimmed(
          [
            [300, 168, 25],
            [420, 96, 27],
            [620, 14, 27],
          ],
          "#d89848",
          COAL,
          10,
        ) +
        rimmed(
          [
            [226, 60, 26],
            [262, 88, 26],
            [304, 180, 32],
            [346, 262, 34],
            [408, 318, 32],
          ],
          "#b0622c",
          COAL,
          11,
        ) +
        rimmed(
          [
            [206, 74, 20],
            [226, 58, 22],
            [252, 50, 18],
          ],
          "#f0dcb0",
          COAL,
          8,
        ) +
        inked(
          "M346 262 384 254 446 340 386 330Z",
          "#8a9aa4",
          spray(400, 296, 30, 40, "#e8f0f4", 0.9),
          9,
        ) +
        rimmed(
          [
            [296, 156, 14],
            [322, 184, 14],
          ],
          "#c8281a",
          COAL,
          6,
        ) +
        rimmed(
          [
            [320, 144, 14],
            [296, 188, 14],
          ],
          "#c8281a",
          COAL,
          6,
        ) +
        painted(curls) +
        crow(96, 238, 0.9, 1) +
        crow(176, 196, 0.62, -1) +
        rimmed(
          [
            [470, 366, 9],
            [490, 352, 9],
            [510, 368, 9],
            [532, 354, 9],
          ],
          "#f0a890",
          COAL,
          5,
        ) +
        rimmed(
          [
            [60, 396, 8],
            [76, 386, 8],
            [94, 396, 8],
          ],
          "#f0a890",
          COAL,
          5,
        ),
    ) +
    fineLines(
      lined(curls) +
        oval(127, 208, 4, 4, CREAM) +
        oval(157, 176, 3, 3, CREAM) +
        stroke(
          "M356 128 400 104M440 86 500 62M530 50 580 32M280 126 292 152M330 224 344 248",
          5,
          "#7a3a14",
        ) +
        stroke("M470 326 500 322M540 330 580 326M440 390 480 384", 5, "#c87c4c"),
    )
  );
};

export const TECHS = {
  "Fertility Rites": { seed: 295, draw: sproutingHands },
  "Animal Labor": { seed: 296, draw: strainingOx },
  Plough: { seed: 297, draw: curlingFurrow },
};
