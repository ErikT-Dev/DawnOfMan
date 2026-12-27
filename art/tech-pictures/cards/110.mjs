import { rope } from "../crafts.mjs";
import { painted, lined } from "../figures.mjs";
import { stroke, fill, spray, oval, dots, pigment, COAL, fineLines } from "../paint.mjs";
import { placed } from "../shapes.mjs";
import { inked, posed, STANDING } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";
import { bar, box, puffs } from "../workshop_parts.mjs";

const fencedPlot = () => {
  const owner = inPose("standing", {
    at: [112, 250],
    size: 0.98,
    skin: "#2a120a",
    light: "#b06030",
    pelt: "#e8b040",
    hair: "short",
    arms: [
      [
        [-34, -40],
        [-12, -10],
      ],
      [
        [60, -86],
        [124, -92],
      ],
    ],
  });
  const picket = (x, y, tall) =>
    inked(
      `M${x - 13} ${y + tall}V${y + 14}L${x} ${y - 8} ${x + 13} ${y + 14}V${y + tall}Z`,
      "#f4e4c0",
      "",
      7,
    );
  return (
    spray(380, 210, 260, 180, "#e8c070", 0.7) +
    pigment(
      fill("M-10 372H612V420H-10Z", "#5a2412") +
        fill("M218 210C320 190 500 190 596 214V380H218Z", "#7a9a3c") +
        Array.from({ length: 9 }, (unused, k) => picket(238 + k * 43, 176, 56)).join("") +
        bar(222, 208, 600, 208, 9, "#c89a5c", 6) +
        box(330, 172, 156, 116, "#d8783c", spray(370, 200, 70, 60, "#ffd8a0", 0.8), 10) +
        fill("M388 288V222H430V288Z", COAL) +
        box(446, 206, 26, 26, "#1f7a78", "", 6) +
        inked("M306 176 408 74 510 176Z", "#a4301a", spray(370, 140, 60, 40, "#f08a50", 0.7), 11) +
        Array.from({ length: 9 }, (unused, k) => picket(238 + k * 43, 296, 84)).join("") +
        bar(222, 334, 600, 334, 11, "#c89a5c", 6) +
        owner.paint +
        inked(
          "M176 388C172 340 184 318 206 318S240 340 236 388Z",
          "#9a9088",
          spray(196, 340, 20, 30, "#e8e0d8", 0.8),
          9,
        ),
    ) +
    fineLines(
      owner.lines +
        stroke("M340 150H476M362 126H454M384 102H432", 5, "#5a120a") +
        oval(206, 348, 12, 12, "#c8281a") +
        oval(206, 348, 5, 5, "#fbf0d8"),
    )
  );
};

const fourBands = () => {
  const bands = [
    [6, 104, "#f0c040", 1],
    [110, 86, "#c83a20", 3],
    [196, 92, "#1f7a78", 5],
    [288, 114, "#5a3420", 7],
  ];
  const standing = (x, y, size, skin, pelt, look) =>
    posed({
      at: [x, y],
      size,
      look,
      ...STANDING,
      arms: [
        [
          [-14, -18],
          [-10, -2],
        ],
        [
          [16, -18],
          [14, -2],
        ],
      ],
      skin,
      pelt,
    });
  const noble = posed({
    at: [300, 78],
    size: 0.8,
    ...STANDING,
    legs: [
      [
        [24, 2],
        [22, 26],
      ],
      [
        [20, 6],
        [14, 28],
      ],
    ],
    arms: [
      [
        [-16, -20],
        [-28, -40],
      ],
      [
        [20, -24],
        [40, -30],
      ],
    ],
    skin: "#5a1f12",
    pelt: "#fbf4e2",
  });
  const carrier = (x) =>
    posed({
      at: [x, 354],
      size: 0.84,
      chest: [24, -16],
      head: [42, -22],
      legs: [
        [
          [-4, 18],
          [-10, 38],
        ],
        [
          [12, 16],
          [10, 38],
        ],
      ],
      arms: [
        [
          [36, 0],
          [40, 16],
        ],
        [
          [10, -20],
          [6, -34],
        ],
      ],
      skin: "#e0a068",
      pelt: "#17100c",
    });
  return (
    pigment(
      bands
        .map(([y, height, colour]) =>
          box(34, y, 532, height, colour, spray(180, y + 20, 240, 40, "#fff0c0", 0.4), 9),
        )
        .join("") +
        box(262, 62, 70, 36, "#8c2a17", "", 7) +
        bar(262, 22, 262, 90, 11, "#8c2a17", 7) +
        noble +
        [130, 214, 390, 474]
          .map((x) => standing(x, 160, 0.72, "#fbe0b0", "#f0c040", x < 300 ? 1 : -1))
          .join("") +
        [86, 172, 258, 344, 430, 516]
          .map((x, k) => standing(x, 250, 0.74, "#f0c088", ["#c83a20", "#f4e4c0"][k % 2], 1))
          .join("") +
        [76, 158, 240, 322, 404, 486]
          .map(
            (x) =>
              carrier(x) +
              puffs(
                [
                  [x + 14, 312, 15],
                  [x + 30, 312, 13],
                ],
                "#a89888",
                COAL,
                5,
              ),
          )
          .join(""),
    ) +
    fineLines(
      [109, 195, 287]
        .map((y) =>
          rope(
            [
              [30, y],
              [165, y + 3],
              [300, y - 2],
              [435, y + 3],
              [570, y],
            ],
            13,
            "#f4e0b0",
            "#6a3418",
          ),
        )
        .map(({ paint, lines }) => paint + lines)
        .join("") +
        fill(
          "M294 34 290 14 300 23 305 12 312 23 321 14 318 35Z",
          "#f8d040",
          `stroke="${COAL}" stroke-width="4"`,
        ) +
        [130, 214, 390, 474]
          .map((x) =>
            bar(x + (x < 300 ? 14 : -14), 118, x + (x < 300 ? 14 : -14), 184, 5, "#e8e0d0", 4),
          )
          .join("") +
        dots(
          [
            [60, 56],
            [90, 40],
            [120, 58],
            [480, 56],
            [510, 40],
            [540, 58],
          ],
          8,
          "#c83a20",
        ),
    )
  );
};

const passedPot = () => {
  const skins = ["#5a1f12", "#2a120a", "#8c3a1c", "#3a160e"];
  const pelts = ["#1f7a78", "#c8281a", "#17100c", "#fbf4e2"];
  const spots = [86, 212, 340, 464];
  const workers = spots.map((x, k) =>
    inPose("standing", {
      at: [x, 262],
      size: 0.76,
      skin: skins[k],
      light: "#c87040",
      pelt: pelts[k],
      hair: ["short", "bun", "short", "long"][k],
      arms: [
        [
          [36, -44],
          [66, -66],
        ],
        [
          [28, -36],
          [64, -52],
        ],
      ],
    }),
  );
  const pot = (x, y, colour, mark) =>
    placed(
      x,
      y,
      0.8,
      0,
      inked(
        "M-14-34H14L10-20C36-10 38 24 16 36H-16C-38 24-36-10-10-20Z",
        colour,
        spray(-10, -4, 16, 24, "#ffe0b0", 0.8),
        9,
      ) + (mark ? stroke("M-26 2-14 12 0 2 14 12 26 2", 5, "#fbf4e2") : ""),
    );
  return (
    spray(300, 220, 330, 180, "#a4602c", 0.5) +
    pigment(
      fill("M-10 366H612V420H-10Z", "#6a3418") +
        painted(workers) +
        pot(152, 196, "#a89080") +
        pot(280, 196, "#c8502a") +
        pot(406, 196, "#c8502a", true) +
        inked("M-10 392C-6 340 20 322 40 340 60 348 66 372 66 392Z", "#a89080", "", 8) +
        inked("M120 392V376C120 344 176 344 176 376V392Z", "#d8a868", "", 8) +
        fill("M136 392C136 366 160 366 160 392Z", "#e8501c") +
        bar(560, 96, 560, 392, 14, "#8a4a20") +
        [150, 236, 322]
          .map(
            (y) =>
              bar(510, y, 608, y, 11, "#8a4a20") +
              pot(538, y - 36, "#c8502a", true) +
              pot(588, y - 36, "#1f7a78", true),
          )
          .join(""),
    ) +
    fineLines(
      lined(workers) +
        [92, 220, 346, 470]
          .map((x) => stroke(`M${x} 60h44m-14-12 14 12-14 12`, 7, "#8c2a17"))
          .join(""),
    )
  );
};

export const TECHS = {
  Property: { seed: 325, draw: fencedPlot },
  "Caste System": { seed: 326, draw: fourBands },
  "Labor Division": { seed: 327, draw: passedPot },
};
