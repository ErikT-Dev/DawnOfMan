import { grip } from "../figures.mjs";
import { stroke, fill, spray, oval, pigment, COAL, fineLines } from "../paint.mjs";
import { limb, within, placed } from "../shapes.mjs";
import { rimmed, inked } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";
import { ear } from "../field_parts.mjs";
import { bar, box } from "../workshop_parts.mjs";

const inlaidBox = () => {
  const left = grip({ at: [150, 150], size: 0.86, turn: 38, skin: "#a85a30", elbow: [-200, 40] });
  const right = grip({
    at: [452, 142],
    size: 0.86,
    turn: -34,
    flip: -1,
    skin: "#a85a30",
    elbow: [-200, 40],
  });
  const petal = (turn, colour) =>
    placed(300, 306, 1, turn, inked("M0-14C-18-34-14-58 0-70 14-58 18-34 0-14Z", colour, "", 5));
  return (
    spray(300, 230, 310, 210, "#f0a850", 0.85) +
    pigment(
      inked(
        "M130 226 190 180H410L470 226Z",
        "#a8541c",
        spray(300, 200, 120, 20, "#ffd090", 0.7),
        11,
      ) +
        box(130, 226, 340, 164, "#7a2c14", spray(240, 270, 140, 60, "#d8703c", 0.7), 12) +
        stroke("M148 244H452V372H148Z", 8, "#f0c050") +
        [0, 60, 120, 180, 240, 300]
          .map((turn, k) => petal(turn, k % 2 === 0 ? "#f4fbf4" : "#58c0c0"))
          .join("") +
        oval(300, 306, 14, 14, COAL) +
        oval(300, 306, 9, 9, "#f0c050") +
        [
          [186, 278],
          [186, 336],
          [414, 278],
          [414, 336],
        ]
          .map(([x, y], k) =>
            inked(
              `M${x} ${y - 20}L${x + 20} ${y} ${x} ${y + 20} ${x - 20} ${y}Z`,
              k % 3 === 0 ? "#58c0c0" : "#f4fbf4",
              "",
              6,
            ),
          )
          .join("") +
        placed(
          150,
          150,
          0.86,
          38,
          bar(0, -120, 0, 96, 15, "#d8a04c") + inked("M-10 92H10L4 146H-4Z", "#c8d4e0", "", 6),
        ) +
        placed(
          452,
          142,
          0.86,
          -34,
          stroke("M-6-100-8 60-2 130M8-100 10 60 4 130", 15, COAL) +
            stroke("M-6-100-8 60-2 130M8-100 10 60 4 130", 7, "#f0c868"),
        ) +
        inked("M368 232 390 236 388 254 366 250Z", "#f4fbf4", "", 5) +
        left.paint +
        right.paint +
        [
          [60, 372, "#58c0c0"],
          [96, 356, "#f4fbf4"],
          [28, 346, "#f4fbf4"],
          [512, 362, "#58c0c0"],
          [552, 346, "#f4fbf4"],
          [560, 384, "#f0c050"],
        ]
          .map(([x, y, colour]) =>
            inked(
              `M${x - 15} ${y + 5}Q${x} ${y - 22} ${x + 15} ${y + 5}Q${x} ${y + 14} ${x - 15} ${y + 5}Z`,
              colour,
              "",
              5,
            ),
          )
          .join(""),
    ) +
    fineLines(left.lines + right.lines)
  );
};

const bentUnderLoad = () => {
  const man = inPose("standing", {
    at: [236, 246],
    size: 1.06,
    look: 1,
    skin: "#5a2814",
    light: "#c87a48",
    pelt: "#1c7a80",
    hair: "short",
    chest: [58, -46],
    head: [108, -62],
    arms: [
      [
        [92, -8],
        [70, -58],
      ],
      [
        [84, 4],
        [60, -50],
      ],
    ],
  });
  const log = (x, y) =>
    bar(x, y, x + 236, y - 64, 25, "#a85e2c") +
    oval(x + 238, y - 65, 13, 16, COAL) +
    oval(x + 238, y - 65, 10, 12, "#f8d090");
  return (
    spray(270, 180, 290, 200, "#ffe0a8", 0.8) +
    pigment(
      fill("M-10 384H612V420H-10Z", "#5a2c18") +
        inked(
          "M430 388 440 330H512L524 388Z",
          "#8a4a24",
          stroke("M456 338 450 384M490 338 496 384", 6, "#4a2210"),
          10,
        ) +
        oval(476, 330, 42, 15, COAL) +
        oval(476, 330, 36, 11, "#f8d090") +
        stroke("M458 330a18 6 0 1 0 36 0a18 6 0 1 0-36 0Z", 4, "#a8602c") +
        placed(
          524,
          300,
          1,
          -24,
          bar(-20, 20, 34, -76, 11, "#d8a04c") +
            inked("M10-92 60-70 44-36 14-56Z", "#5a6470", "", 7),
        ),
    ) +
    pigment(man.paint) +
    fineLines(man.lines) +
    pigment(
      placed(
        -44,
        100,
        1,
        -20,
        [0, 1, 2, 3, 4, 5]
          .map((k) =>
            bar(
              64 + k * 4,
              118 - k * 11,
              356 + k * 4,
              24 - k * 9 - (k % 2) * 8,
              10,
              k % 2 === 0 ? "#b8c850" : "#7a9a34",
              6,
            ),
          )
          .join("") +
          log(104, 200) +
          log(92, 172) +
          log(110, 144) +
          rimmed(
            [
              [150, 212, 11],
              [144, 160, 11],
              [156, 70, 11],
            ],
            "#fbe8b8",
          ) +
          rimmed(
            [
              [290, 176, 11],
              [286, 120, 11],
              [298, 30, 11],
            ],
            "#fbe8b8",
          ) +
          inked(
            "M176 96 204 66 246 66 262 88 240 112 196 116Z",
            "#a8b0b8",
            spray(210, 82, 26, 16, "#ffffff", 0.8),
            8,
          ),
      ),
    )
  );
};

const hornOfPlenty = () => {
  const loaf = (x, y, turn) =>
    placed(
      x,
      y,
      1,
      turn,
      inked(
        "M-44 8C-48-26 48-26 44 8 40 24-40 24-44 8Z",
        "#d8883c",
        spray(-8, -8, 26, 12, "#ffe0a0", 0.8) +
          stroke("M-20-12-12 6M2-15 10 4M24-12 30 6", 5, "#7a3a14"),
        8,
      ),
    );
  const apple = (x, y, colour) =>
    oval(x, y, 25, 24, COAL) +
    oval(x, y, 20, 19, colour) +
    spray(x - 6, y - 7, 9, 8, "#ffffff", 0.7) +
    stroke(`M${x} ${y - 17}l5-13`, 5, COAL);
  const ears = [
    ear(440, 214, 0.86, 72, "#f8d050", { rows: 6, bristle: 50 }),
    ear(428, 238, 0.86, 92, "#f8d050", { rows: 6, bristle: 50 }),
  ];
  const trout = (x, y, turn) =>
    placed(
      x,
      y,
      1.4,
      turn,
      inked(
        "M-44 0C-24-22 14-24 40 0 14 24-24 22-44 0ZM-36 0-66-20-58 0-66 20Z",
        "#5aa8c0",
        spray(0, -8, 30, 10, "#ffffff", 0.7),
        6,
      ) +
        stroke("M12-14Q20 0 12 14", 4, COAL) +
        oval(24, -4, 4, 4, COAL),
    );
  const spine = [
    [70, 64, 14],
    [40, 120, 38],
    [90, 190, 78],
    [190, 208, 122],
    [290, 184, 168],
  ];
  return (
    spray(270, 200, 300, 210, "#7a3c14", 0.8) +
    pigment(
      rimmed(spine, "#b8481c", COAL, 14) +
        within(
          limb(spine, COAL),
          spray(170, 160, 150, 50, "#ffb060", 0.8) +
            stroke(
              "M20 100 66 112M46 176 110 128M96 246 126 138M168 280 160 130M244 290 214 110",
              11,
              "#f0c050",
            ),
        ) +
        placed(
          306,
          180,
          1,
          -12,
          oval(0, 0, 46, 98, COAL) + oval(0, 0, 38, 90, "#f0c050") + oval(6, 0, 28, 76, "#3a140a"),
        ) +
        ears.map(({ paint }) => paint).join("") +
        apple(352, 150, "#d8301c") +
        apple(390, 178, "#6aa83c") +
        trout(408, 268, 24) +
        apple(344, 232, "#d8301c") +
        loaf(348, 300, 14) +
        trout(500, 338, 14) +
        loaf(420, 346, -6) +
        loaf(300, 366, 4) +
        apple(230, 376, "#6aa83c") +
        apple(362, 380, "#d8301c") +
        loaf(554, 384, -4),
    ) +
    fineLines(ears.map(({ lines }) => lines).join(""))
  );
};

export const TECHS = {
  Craftsmanship: { seed: 407, draw: inlaidBox },
  "Material Gather": { seed: 408, draw: bentUnderLoad },
  "Food Producing": { seed: 409, draw: hornOfPlenty },
};
