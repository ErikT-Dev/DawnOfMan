import { aurochs } from "../background.mjs";
import { grip } from "../figures.mjs";
import { blaze } from "../fire_and_stones.mjs";
import { stroke, fill, spray, oval, pigment, COAL, fineLines } from "../paint.mjs";
import { limb, placed } from "../shapes.mjs";
import { rimmedLimbs, inked, posed, RUNNING, STANDING } from "../small_parts.mjs";
import { bar, sparks } from "../workshop_parts.mjs";

const heldTorch = () => {
  const fist = grip({
    at: [340, 336],
    size: 1.02,
    skin: "#b8622c",
    light: "#ffc070",
    elbow: [260, 74],
    flip: 1,
  });
  const moth = (x, y, turn) =>
    placed(
      x,
      y,
      1,
      turn,
      fill(
        "M0 0C-10-24-34-22-30-4-28 10-10 10 0 2 10 10 28 10 30-4 34-22 10-24 0 0Z",
        "#f4e4c0",
        `stroke="${COAL}" stroke-width="5"`,
      ) + stroke("M0-6V12", 6, COAL),
    );
  return (
    spray(320, 130, 330, 230, "#ffb040", 1) +
    `<g opacity=".85">${pigment(aurochs(110, 150, 1.7, "#7a2410") + aurochs(96, 262, 1.4, COAL))}</g>` +
    pigment(
      bar(340, 190, 340, 420, 32, "#8a5028", 12) +
        inked(
          "M302 136H378L368 226H312Z",
          "#e8d4a8",
          stroke("M296 156 384 174M300 184 380 202M306 210 376 224", 8, "#8a6a3a"),
          11,
        ) +
        blaze(340, 160, 1.5) +
        fist.paint +
        moth(466, 96, 24) +
        moth(214, 62, -30) +
        moth(508, 190, -14),
    ) +
    fineLines(fist.lines + sparks(4, 20, 340, 76, 130, 70))
  );
};

const spinningStick = () => {
  const skin = "#8a3c1c";
  const bowLine = "M96 254C150 330 420 330 524 190";
  return (
    spray(310, 230, 320, 200, "#fff0c0", 0.8) +
    pigment(
      limb(
        [
          [352, 330, 14],
          [386, 290, 20],
          [362, 240, 26],
          [404, 180, 32],
          [384, 110, 40],
          [428, 40, 48],
        ],
        "#7a726c",
      ) +
        inked(
          "M120 352 470 340 496 376 134 394Z",
          "#d89c50",
          stroke("M150 368 460 356", 5, "#8a5428"),
          12,
        ) +
        [196, 250, 392].map((x) => oval(x, 354, 15, 7, COAL)).join("") +
        spray(322, 346, 60, 34, "#ff6a14", 1) +
        bar(326, 96, 322, 340, 22, "#a8541c", 11) +
        stroke(bowLine, 31, COAL) +
        stroke(bowLine, 19, "#c8742c") +
        stroke("M100 254 520 196", 15, COAL) +
        stroke("M100 254 520 196", 7, "#fff4d8") +
        [214, 226, 238]
          .map(
            (y) =>
              stroke(`M310 ${y + 5}L340 ${y - 5}`, 12, COAL) +
              stroke(`M310 ${y + 5}L340 ${y - 5}`, 7, "#fff4d8"),
          )
          .join("") +
        inked("M284 72H370L360 104H294Z", "#8a929c", "", 10) +
        rimmedLimbs(
          [
            [
              [122, -20, 62],
              [210, 18, 50],
              [300, 52, 48],
            ],
            ...[0, 1, 2, 3].map((k) => [
              [296 + k * 17, 44 + k * 3, 19],
              [310 + k * 18, 62 + k * 2, 18],
              [306 + k * 17, 88, 14],
            ]),
            [
              [600, 130, 58],
              [560, 160, 48],
              [530, 190, 46],
            ],
          ],
          skin,
        ) +
        rimmedLimbs(
          [0, 1, 2, 3].map((k) => [
            [548 - k * 7, 168 + k * 16, 18],
            [512 - k * 7, 174 + k * 15, 16],
          ]),
          skin,
        ) +
        placed(
          60,
          366,
          1,
          0,
          stroke(
            "M-40 20C-30-20 10-30 40 10M-30 26C-10-10 20-20 50 22M-44 4C-10 0 20 10 46 30M-20-14C0 10 20 20 30 34",
            8,
            "#7a4a1c",
          ),
        ),
    ) +
    fineLines(sparks(3, 18, 322, 344, 60, 22, "#ff8a1c", Math.PI, Math.PI * 2))
  );
};

const toweringFire = () => {
  const trunks = [
    [90, 392, 326, 120],
    [510, 392, 274, 120],
    [160, 398, 318, 130],
    [440, 398, 282, 130],
    [236, 402, 306, 140],
    [364, 402, 294, 140],
  ];
  const reveller = (x, y, size, look, up) =>
    posed({
      at: [x, y],
      size,
      look,
      skin: "#140a08",
      pelt: "#140a08",
      ...(up ? RUNNING : STANDING),
      arms: [
        [
          [16, -44],
          [22, -64],
        ],
        [
          [-14, -44],
          [-18, -62],
        ],
      ],
    });
  return (
    spray(300, 190, 400, 260, "#ff9a24", 1) +
    pigment(
      blaze(300, 372, 2.5) +
        blaze(196, 384, 1.7) +
        blaze(404, 384, 1.7) +
        blaze(300, 300, 2.3) +
        trunks.map(([x, y, toX, toY]) => bar(x, y, toX, toY, 21, "#6a3414", 9)).join("") +
        blaze(250, 392, 1.15) +
        blaze(352, 392, 1.15) +
        blaze(300, 398, 1.35) +
        [
          [36, 352, 0.92, 1, true],
          [96, 366, 0.8, -1, false],
          [508, 366, 0.8, 1, false],
          [566, 352, 0.92, -1, true],
        ]
          .map((one) => reveller(...one))
          .join(""),
    ) +
    fineLines(sparks(17, 60, 300, 150, 290, 150, "#ffe070"))
  );
};

export const TECHS = {
  Torch: { seed: 444, draw: heldTorch },
  "Bow Drill": { seed: 445, draw: spinningStick },
  Bonfire: { seed: 446, draw: toweringFire },
};
