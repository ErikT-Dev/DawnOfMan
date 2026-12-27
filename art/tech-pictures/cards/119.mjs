import { pointsAlong } from "../crafts.mjs";
import { person, painted, lined } from "../figures.mjs";
import { stroke, fill, spray, oval, dots, pigment, COAL, fineLines } from "../paint.mjs";
import { line, limbs, within, placed } from "../shapes.mjs";
import { rimmed, rimmedLimbs, inked } from "../small_parts.mjs";
import { sheep } from "../field_parts.mjs";
import { bar } from "../workshop_parts.mjs";

const cowMeadow = () => {
  const grazing = (x, y, size, look, coat, patch) => {
    const body = [
      [
        [-70, -26, 66],
        [0, -20, 72],
        [58, -28, 66],
      ],
      [
        [-78, -10, 40],
        [-84, 36, 20],
        [-80, 84, 17],
      ],
      [
        [46, -4, 36],
        [42, 40, 19],
        [44, 84, 17],
      ],
      [
        [66, -30, 52],
        [104, 8, 36],
        [118, 44, 32],
        [128, 70, 26],
      ],
    ];
    return placed(
      x,
      y,
      size,
      0,
      rimmedLimbs(
        [
          [
            [-54, 0, 28],
            [-46, 84, 16],
          ],
          [
            [58, 0, 28],
            [66, 84, 16],
          ],
          [
            [-102, -40, 9],
            [-112, 30, 13],
          ],
        ],
        "#4a2414",
      ) +
        rimmed(
          [
            [104, 8, 10],
            [128, -4, 9],
            [136, 14, 5],
          ],
          "#fbf2dc",
          COAL,
          7,
        ) +
        rimmedLimbs(body, coat, COAL, 9) +
        within(
          limbs(body, COAL),
          oval(-50, -36, 34, 26, patch) +
            oval(24, -10, 30, 24, patch) +
            oval(114, 40, 9, 26, patch) +
            spray(0, -60, 100, 24, "#ffffff", 0.5),
        ) +
        oval(-34, 18, 18, 11, "#f0a8a0") +
        oval(124, 34, 5, 5, COAL),
      look,
    );
  };
  const fence = (points) =>
    stroke(line(points), 13, COAL) +
    stroke(line(points), 6, "#fbe8c0") +
    pointsAlong(points)
      .filter((unused, k) => k % 5 === 0)
      .map(([x, y]) => bar(x, y + 14, x, y - 20, 7, "#fbe8c0", 6))
      .join("");
  return (
    fill("M0 0H600V200H0Z", "#9cc8d8", 'opacity=".8" filter="url(#melt)"') +
    pigment(
      fill("M-10 170C80 80 200 70 300 130 400 60 520 50 612 120V420H-10Z", "#7aa048") +
        fill("M300 130C400 60 520 50 612 120V260H300Z", "#5a8a3a") +
        fence([
          [-10, 176],
          [100, 120],
          [220, 122],
          [340, 150],
        ]) +
        fence([
          [340, 150],
          [440, 110],
          [540, 116],
          [612, 140],
        ]) +
        fill("M-10 250C140 190 300 220 612 200V420H-10Z", "#8ab850") +
        inked("M496 196C490 130 520 92 540 92S592 130 586 196Z", "#f0c040", "", 9) +
        grazing(430, 262, 0.72, 1, "#8a4020", "#fbf2dc") +
        grazing(170, 280, 1.12, -1, "#fbf2dc", "#2a1610") +
        fence([
          [-10, 408],
          [200, 396],
          [400, 400],
          [612, 390],
        ]),
    ) +
    fineLines(
      dots(
        [
          [330, 330],
          [360, 356],
          [540, 330],
          [570, 300],
          [470, 366],
          [300, 300],
          [50, 380],
          [600, 360],
        ],
        6,
        "#fff4d0",
      ) +
        dots(
          [
            [345, 346],
            [520, 350],
            [310, 370],
            [420, 346],
            [560, 370],
          ],
          6,
          "#e0482c",
        ) +
        stroke("M520 130 516 180M540 110V180M560 130 566 180", 4, "#8a5a18"),
    )
  );
};

const sheepDog = () => {
  const look = { wool: "#fbf2dc", skin: "#3a2018", curl: "#a88860" };
  const bunch = [
    sheep(286, 82, 0.66, 1, look),
    sheep(436, 92, 0.74, 1, look),
    sheep(480, 210, 0.92, 1, look),
  ];
  const coat = [
    [
      [96, 286, 50],
      [170, 286, 56],
      [236, 268, 58],
    ],
    [
      [92, 290, 44],
      [56, 330, 20],
      [20, 372, 15],
    ],
    [
      [236, 280, 38],
      [282, 326, 19],
      [330, 350, 15],
    ],
    [
      [246, 262, 48],
      [286, 236, 36],
      [304, 224, 44],
    ],
    [
      [308, 226, 34],
      [344, 238, 20],
      [354, 242, 17],
    ],
    [
      [78, 278, 20],
      [40, 262, 22],
      [8, 276, 8],
    ],
  ];
  return (
    spray(200, 290, 260, 130, "#f0a050", 0.5) +
    pigment(
      fill("M-10 384C200 372 400 378 612 330V420H-10Z", "#4a1a10") +
        painted(bunch) +
        rimmedLimbs(
          [
            [
              [110, 296, 34],
              [130, 340, 18],
              [104, 376, 14],
            ],
            [
              [222, 286, 32],
              [220, 338, 17],
              [252, 368, 14],
            ],
          ],
          "#6a5a54",
          "#fbe8c8",
          8,
        ) +
        rimmedLimbs(coat, "#2a2224", "#fbe8c8", 11) +
        within(
          limbs(coat, COAL),
          oval(258, 288, 34, 26, "#fffaf0") +
            oval(348, 246, 30, 13, "#fffaf0") +
            oval(14, 274, 18, 14, "#fffaf0") +
            oval(26, 368, 14, 14, "#fffaf0") +
            oval(326, 352, 14, 12, "#fffaf0") +
            spray(170, 262, 90, 16, "#a8a0b0", 0.6),
        ) +
        inked(
          "M296 208C276 200 258 214 258 240 274 246 290 236 300 222Z",
          "#2a2224",
          "",
          6,
          "#fbe8c8",
        ) +
        oval(360, 236, 9, 8, COAL),
    ) +
    fineLines(
      lined(bunch) +
        oval(318, 224, 6, 5, "#fffaf0") +
        oval(320, 224, 3, 3, COAL) +
        stroke("M336 252 352 252", 4, COAL) +
        stroke(
          "M20 330-6 330M40 300 12 304M150 390 110 396M380 330 410 316M396 350 430 338",
          6,
          "#fbe0b0",
        ),
    )
  );
};

const oneLeggedHerder = () => {
  const zebu = (x, y, size, look) =>
    placed(
      x,
      y,
      size,
      0,
      rimmedLimbs(
        [
          [
            [-70, -8, 60],
            [0, -4, 66],
            [54, -10, 60],
          ],
          [
            [-74, 6, 30],
            [-72, 92, 15],
          ],
          [
            [-46, 6, 26],
            [-44, 92, 14],
          ],
          [
            [40, 6, 26],
            [40, 92, 14],
          ],
          [
            [62, 6, 26],
            [66, 92, 15],
          ],
          [
            [60, -14, 46],
            [96, -44, 32],
            [118, -28, 24],
          ],
          [
            [30, -34, 34],
            [36, -54, 26],
          ],
        ],
        "#f0dcb8",
        COAL,
        9,
      ) +
        rimmed(
          [
            [94, -56, 12],
            [70, -90, 11],
            [80, -140, 5],
          ],
          "#fffaf0",
          COAL,
          7,
        ) +
        rimmed(
          [
            [98, -56, 12],
            [126, -86, 11],
            [122, -140, 5],
          ],
          "#fffaf0",
          COAL,
          7,
        ) +
        oval(106, -42, 5, 5, COAL),
      look,
    );
  const herder = person({
    size: 1,
    skin: "#8a3c1c",
    light: "#f09050",
    hair: "short",
    pelt: "#d8281c",
    mark: "#fff0c8",
    hip: [292, 214],
    chest: [296, 136],
    head: [310, 76],
    arms: [
      [
        [340, 150],
        [372, 118],
      ],
      [
        [336, 176],
        [372, 146],
      ],
    ],
    legs: [
      [
        [288, 290],
        [288, 370],
        [312, 382],
      ],
      [
        [352, 252],
        [306, 300],
        [300, 320],
      ],
    ],
  });
  return (
    spray(300, 170, 330, 230, "#f0a03c", 0.98) +
    pigment(
      fill("M-10 366C140 350 460 352 612 366V420H-10Z", "#2c1a10") +
        zebu(110, 268, 0.94, 1) +
        zebu(516, 268, 0.94, -1) +
        fill(
          "M270 116C240 150 232 230 236 290L292 268 312 120Z",
          "#d8281c",
          `stroke="${COAL}" stroke-width="8"`,
        ) +
        herder.paint +
        bar(376, 390, 376, 18, 9, "#f0d090", 7) +
        rimmed(
          [
            [364, 118, 17],
            [390, 118, 15],
          ],
          "#8a3c1c",
          COAL,
          5,
        ) +
        rimmed(
          [
            [364, 148, 17],
            [390, 146, 15],
          ],
          "#8a3c1c",
          COAL,
          5,
        ) +
        inked("M246 224C232 236 228 262 246 270S274 250 264 232L260 214H250Z", "#f0b838", "", 7),
    ) +
    fineLines(herder.lines)
  );
};

export const TECHS = {
  "Local Pastures": { seed: 356, draw: cowMeadow },
  "Dog Herding": { seed: 357, draw: sheepDog },
  Herding: { seed: 358, draw: oneLeggedHerder },
};
