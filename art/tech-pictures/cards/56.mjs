import { ground, stagAt } from "../background.mjs";
import { grip } from "../figures.mjs";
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
  strokes,
  fineLines,
} from "../paint.mjs";
import { limb, placed, around } from "../shapes.mjs";
import { rimmed } from "../small_parts.mjs";

const paintedDrum = () => {
  const rays = around(16, 270, 118, 48, 47).map(([x, y]) => [
    x,
    y,
    (x - 270) * 0.34,
    (y - 118) * 0.34,
  ]);
  return (
    spray(280, 200, 300, 210, "#e08a3c", 0.75) +
    pigment(
      oval(270, 204, 206, 194, COAL) +
        oval(270, 204, 196, 184, "#c8782c") +
        shaded(
          oval(270, 204, 176, 165, "#f4e4c0", `stroke="#3a160c" stroke-width="7"`),
          spray(200, 130, 130, 100, "#fffaf0", 0.9) + spray(360, 320, 130, 90, "#c08a50", 0.75),
        ) +
        oval(270, 118, 34, 33, "#c2301c") +
        strokes(rays, 7, "#c2301c") +
        stagAt(262, 268, 0.62, "#2a120a") +
        [
          [
            [640, 356, 66],
            [560, 332, 50],
            [500, 296, 40],
          ],
        ]
          .map((points) => rimmed(points, "#2a120a", "#e8a860", 6))
          .join("") +
        rimmed(
          [
            [540, 346, 13],
            [470, 250, 13],
            [426, 176, 14],
          ],
          "#e8b050",
        ) +
        shaded(
          oval(418, 160, 27, 30, "#8c2a17", `stroke="#1c0a06" stroke-width="6"`),
          spray(408, 148, 16, 16, "#f08a60", 0.9),
        ) +
        [-15, 3, 21]
          .map((shift) =>
            rimmed(
              [
                [524 + shift * 0.6, 288 + shift, 17],
                [500 + shift * 0.6, 302 + shift, 16],
                [488 + shift * 0.6, 316 + shift, 13],
              ],
              "#2a120a",
              "#e8a860",
              5,
            ),
          )
          .join(""),
    ) +
    fineLines(
      stroke("M130 330C200 350 340 350 410 330", 6, "#8c2a17") +
        dots(
          [
            [150, 180],
            [142, 210],
            [146, 240],
            [394, 210],
            [398, 240],
          ],
          6,
          "#8c2a17",
        ) +
        around(20, 270, 204, 187, 175)
          .map(([x, y]) => dots([[x, y]], 5, COAL))
          .join("") +
        stroke(
          "M470 120C486 104 486 84 474 66M498 136C522 112 522 74 504 46M526 152C556 122 558 66 536 26",
          7,
          "#fbe4a4",
        ) +
        stroke("M48 110C36 90 36 70 46 52M22 126C6 96 6 62 20 34", 7, "#fbe4a4") +
        stroke("M578 326 566 362M598 332 586 372", 6, CREAM),
    )
  );
};

const logSticksClappers = () => {
  const stick = (points) => rimmed(points, "#f0dcb0");
  const beating = (x, y, turn, flip) =>
    grip({
      at: [x, y],
      size: 0.66,
      turn,
      flip,
      skin: "#7a2414",
      light: "#e08a50",
      elbow: [-190, -70],
    });
  const left = beating(178, 92, 62, 1);
  const right = beating(352, 92, -62, -1);
  return (
    spray(260, 230, 290, 180, "#f4cc94", 0.75) +
    pigment(
      ground(394, "#4a1c10") +
        fill("M88 330 60 394H92L122 336ZM400 330 428 394H396L366 336Z", "#2a120a") +
        shaded(
          fill(
            "M46 208C150 196 330 196 430 208 452 240 452 306 430 342 330 354 150 354 46 342 24 306 24 240 46 208Z",
            "#8c4a20",
            `stroke="#2a120a" stroke-width="8"`,
          ),
          spray(240, 214, 210, 26, "#f0b468", 0.9) + spray(240, 346, 220, 34, "#3a160c", 0.9),
        ) +
        oval(432, 275, 25, 65, "#e8c080", `stroke="#2a120a" stroke-width="7"`) +
        oval(434, 275, 15, 47, COAL) +
        fill("M96 232H350V252H232V284H350V304H96V284H206V252H96Z", COAL) +
        stick(
          [
            [86, 40, 14],
            [178, 92, 15],
            [262, 206, 21],
          ].map(([x, y, w], k) => (k === 1 ? [174, 122, w] : [x, y, w])),
        ) +
        stick([
          [444, 40, 14],
          [356, 122, 15],
          [304, 160, 21],
        ]) +
        left.paint +
        right.paint +
        [
          [506, 134, -13],
          [562, 134, 13],
        ]
          .map(([x, y, turn]) =>
            placed(
              x,
              y,
              1,
              turn,
              shaded(
                fill(
                  "M-20-92C-8-104 10-104 20-92L24 60C20 96-20 96-24 60Z",
                  "#f4ead0",
                  `stroke="#2a120a" stroke-width="7"`,
                ),
                spray(12, 0, 16, 90, "#b88a50", 0.8),
              ),
            ),
          )
          .join("") +
        limb(
          [
            [518, 226, 9],
            [534, 252, 10],
            [552, 226, 9],
          ],
          "#8c2a17",
        ),
    ) +
    fineLines(
      left.lines +
        right.lines +
        stroke("M258 180 244 158M284 176V152M320 188 344 176", 6, "#fffaf0") +
        stroke("M534 26V4M516 28 508 8M552 28 560 8", 6, "#8c2a17") +
        [100, 130, 160]
          .map((y) =>
            stroke(
              `M${496 + (y - 134) * -0.2} ${y}h22M${552 - (y - 134) * 0.2} ${y}h22`,
              5,
              "#8c2a17",
            ),
          )
          .join("") +
        stroke(
          "M60 330 80 316 100 330 120 316 140 330 160 316 180 330 200 316 220 330 240 316 260 330 280 316 300 330 320 316 340 330 360 316 380 330",
          5,
          "#f0dcb0",
        ) +
        dots(
          [
            [486, 330],
            [514, 344],
            [542, 330],
            [570, 344],
            [486, 366],
            [542, 366],
          ],
          6,
          "#8c2a17",
        ),
    )
  );
};

const stampingFeet = () => {
  const foot = (x, y, flip, colour) => ({
    sole: placed(
      x,
      y,
      1.08,
      84,
      fill(
        "M-12 70C-32 62-30 34-20 10-32-12-40-32-26-48-6-60 24-56 34-38 40-20 26-4 20 16 24 44 18 76-12 70Z",
        colour,
      ),
      flip,
    ),
    toes: placed(
      x,
      y,
      1.08,
      84,
      [
        [-28, -70, 13],
        [-3, -78, 10],
        [18, -76, 9],
        [36, -66, 8],
        [50, -52, 7],
      ]
        .map(([toeX, toeY, r]) => oval(toeX, toeY, r, r * 1.25, colour))
        .join(""),
      flip,
    ),
  });
  const steps = [
    [96, 286, 1],
    [194, 122, -1],
    [292, 286, 1],
    [390, 122, -1],
    [488, 286, 1],
  ].map(([x, y, side]) => ({ x, y, side, ...foot(x, y, side, side === 1 ? "#8c2a17" : COAL) }));
  const beats = Array.from({ length: 11 }, (unused, k) => [40 + k * 52, k % 2 ? 7 : 15]);
  return (
    spray(300, 200, 330, 200, "#f0c088", 0.75) +
    pigment(
      steps.map(({ sole }) => sole).join("") +
        beats
          .map(([x, r]) => oval(x, 384, r, r * 0.9, "#c8781c") + oval(x, 26, r, r * 0.9, "#c8781c"))
          .join(""),
    ) +
    fineLines(steps.map(({ toes }) => toes).join(""))
  );
};

export const TECHS = {
  "Shaman Drum": { seed: 163, draw: paintedDrum },
  Percussions: { seed: 164, draw: logSticksClappers },
  Rhythm: { seed: 165, draw: stampingFeet },
};
