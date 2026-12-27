import { ground, stagAt, bison } from "../background.mjs";
import { person } from "../figures.mjs";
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
import { limb, limbs, within, placed, around } from "../shapes.mjs";

const teardrop =
  "M300 22C340 70 420 190 424 270 426 344 370 392 300 392S174 344 176 270C180 190 260 70 300 22Z";
const flakedAxe = () => {
  const TONES = ["#8a7a6c", "#3a302a", "#6a5a50", "#2a211c", "#9a8a7a", "#4a3e36"];
  const sides = [-1, 1].flatMap((side) =>
    [
      [8, 66, 30, 66],
      [40, 112, 44, 50],
      [74, 172, 56, 42],
      [104, 232, 62, 46],
      [116, 296, 70, 44],
      [92, 350, 72, 42],
    ].map(([x, y, rx, ry], k) => {
      const turn = side * (24 - k * 9);
      return {
        at: [300 + side * x, y + (side === 1 ? 16 : 0), rx, ry, turn],
        colour: TONES[(k * 2 + (side === 1 ? 1 : 0)) % 6],
        side,
      };
    }),
  );
  const scar = ({ at: [x, y, rx, ry, turn], colour }) =>
    placed(x, y, 1, turn, oval(0, 0, rx + 4, ry + 4, COAL) + oval(0, 0, rx, ry, colour));
  const ripples = ({ at: [x, y, rx, ry, turn], side }) =>
    placed(
      x,
      y,
      1,
      turn,
      stroke(
        [0.35, 0.68]
          .map(
            (part) =>
              `M${side * rx * -part} ${-ry * 0.56}Q${side * rx * (-part - 0.28)} 0 ${side * rx * -part} ${ry * 0.56}`,
          )
          .join(""),
        3,
        "#d8c8b4",
      ),
    );
  const brother = (x, y, size, turn, dark, light) =>
    placed(
      x,
      y,
      size,
      turn,
      shaded(
        fill("M0-52C16-30 38 0 38 22 36 46 18 52 0 52S-36 46-38 22C-38 0-16-30 0-52Z", dark),
        spray(-14, 6, 24, 40, light, 0.9),
      ) + stroke("M0-46-6-10-24 4M-6-10 14 14 4 48M14 14 34 8M-6-10 10-24", 4, "#e8c8a0"),
    );
  return (
    spray(300, 220, 260, 230, "#f4c890", 0.85) +
    hand(52, 58, 0.56, -10, "#8c2a17") +
    hand(550, 58, 0.56, 10, "#8c2a17") +
    pigment(
      fill(teardrop, "#17100c") +
        within(
          fill(teardrop, "#000"),
          fill(teardrop, "#5a4c42") +
            [
              [306, 120, 34, 60, 6],
              [326, 330, 60, 56, -20],
              [278, 300, 52, 62, 24],
              [318, 236, 46, 58, -14],
              [286, 186, 42, 58, 14],
            ]
              .map((at, k) =>
                scar({ at, colour: ["#6a5a50", "#8a7a6c", "#4a3e36", "#9a8a7a", "#5e5046"][k] }),
              )
              .join("") +
            sides.toReversed().map(scar).join("") +
            fill(
              "M150 350C200 336 230 366 270 352 310 340 350 372 440 344L430 410H170Z",
              "#d8b888",
            ),
        ) +
        brother(86, 170, 0.92, -12, "#4a1e12", "#a4562c") +
        brother(76, 316, 0.98, 8, "#17100c", "#7a6656") +
        brother(516, 170, 0.92, 12, "#17100c", "#7a6656") +
        brother(526, 316, 0.98, -8, "#4a1e12", "#a4562c"),
    ) +
    fineLines(
      within(
        fill(teardrop, "#000"),
        sides.map(ripples).join("") +
          dots(
            [
              [214, 372],
              [246, 382],
              [284, 372],
              [318, 384],
              [352, 376],
              [380, 366],
            ],
            4,
            "#8a5a34",
          ),
      ) + stroke(teardrop, 5, "#17100c"),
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
