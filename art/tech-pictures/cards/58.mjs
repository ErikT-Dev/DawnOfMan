import { hut } from "../camp_parts.mjs";
import { person } from "../figures.mjs";
import { fur } from "../fur.mjs";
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
import { limb, limbs, around } from "../shapes.mjs";
import { fish, posed, STANDING } from "../small_parts.mjs";

const rulerOverVillages = () => {
  const ruler = person({
    size: 1.12,
    skin: "#6a2412",
    light: "#e08a50",
    pelt: "#a4281a",
    mark: "#f4e4c0",
    isFront: true,
    hair: "long",
    hip: [300, 214],
    chest: [300, 136],
    head: [300, 68],
    arms: [
      [
        [222, 170],
        [196, 116],
      ],
      [
        [378, 170],
        [404, 116],
      ],
    ],
    legs: [
      [
        [222, 232],
        [292, 262],
        [318, 266],
      ],
      [
        [378, 232],
        [308, 258],
        [282, 266],
      ],
    ],
  });
  const village = (x, y) =>
    [
      [-38, -6, 0.62],
      [36, -8, 0.62],
      [0, 10, 0.86],
    ]
      .map(([dx, dy, size]) => hut(x + dx, y + dy, size, "#5a1c10", "#c8602c"))
      .join("");
  const places = [
    [82, 236],
    [76, 364],
    [524, 236],
    [518, 364],
  ];
  return (
    spray(300, 130, 220, 170, "#fbdca0", 0.95) +
    pigment(
      limbs(
        [
          [
            [250, 280, 9],
            [190, 262, 9],
            [132, 250, 9],
          ],
          [
            [254, 296, 9],
            [200, 330, 9],
            [136, 362, 9],
          ],
          [
            [350, 280, 9],
            [410, 262, 9],
            [470, 250, 9],
          ],
          [
            [346, 296, 9],
            [400, 330, 9],
            [460, 362, 9],
          ],
        ],
        "#f4e4c0",
      ) +
        oval(300, 274, 118, 30, "#a4281a") +
        strokes(
          around(16, 300, 274, 112, 26).map(([x, y]) => [x, y, (x - 300) * 0.12, 9]),
          6,
          "#a4281a",
        ) +
        ruler.paint +
        limb(
          [
            [196, 20, 11],
            [198, 130, 12],
            [202, 262, 11],
          ],
          "#5a2410",
        ) +
        oval(196, 20, 17, 17, "#f4e4c0") +
        [
          [-24, -34],
          [-9, -54],
          [9, -54],
          [24, -34],
        ]
          .map(([dx, dy]) =>
            limb(
              [
                [300 + dx * 0.8, 42, 8],
                [300 + dx * 1.7, 42 + dy * 0.72, 11],
              ],
              "#a4281a",
            ),
          )
          .join("") +
        places.map(([x, y]) => village(x, y)).join(""),
    ) +
    fineLines(
      ruler.lines +
        fish(266, 352, 0.72, -8, "#17100c") +
        fish(272, 384, 0.72, 4, "#17100c") +
        fill("M318 346H372C376 372 366 392 345 392S314 372 318 346Z", "#8c2a17") +
        oval(345, 346, 27, 7, "#17100c") +
        dots(
          [
            [330, 340],
            [345, 335],
            [360, 340],
          ],
          8,
          "#f4e4c0",
        ),
    )
  );
};

const bisonCrown = () => {
  const horn = (side) => [
    [300 + side * 92, 116, 50],
    [300 + side * 176, 106, 40],
    [300 + side * 214, 54, 26],
    [300 + side * 196, 8, 7],
  ];
  const guard = (x, look) =>
    posed({
      at: [x, 300],
      size: 1.5,
      ...STANDING,
      look,
      skin: "#e0904c",
      pelt: "#8c2a17",
      hair: "#17100c",
      arms: [
        [
          [16, -22],
          [24, -30],
        ],
      ],
    }) +
    stroke(`M${x + 36 * look} 180V366`, 8, "#e8c890") +
    fill(`M${x + 36 * look - 11} 184L${x + 36 * look} 150 ${x + 36 * look + 11} 184Z`, "#e8c890");
  return (
    spray(300, 190, 290, 210, "#d87a30", 0.85) +
    pigment(
      guard(62, 1) +
        guard(538, -1) +
        fill("M150 420C156 340 214 306 300 306S444 340 450 420Z", "#8c2a17") +
        limbs(
          [horn(-1), horn(1)].map((points) => points.map(([x, y, w]) => [x, y, w + 10])),
          "#17100c",
        ) +
        limbs([horn(-1), horn(1)], "#f0dcb0") +
        fill(
          "M176 124C184 40 246 18 300 18S416 40 424 124C440 190 426 270 410 312L372 330 356 180H244L228 330 190 312C174 270 160 190 176 124Z",
          "#2a140c",
        ) +
        shaded(
          fill(
            "M234 158C238 130 362 130 366 158 372 220 360 272 332 300 312 316 288 316 268 300 240 272 228 220 234 158Z",
            "#b8582a",
          ),
          spray(300, 210, 50, 80, "#f0a868", 0.85) +
            spray(240, 270, 40, 60, "#5a2410", 0.8) +
            spray(360, 270, 40, 60, "#5a2410", 0.8),
        ) +
        fill(
          "M218 164C224 112 262 104 300 104S376 112 382 164C350 142 250 142 218 164Z",
          "#2a140c",
        ) +
        oval(300, 346, 27, 25, "#f0dcb0", `stroke="#17100c" stroke-width="6"`),
    ) +
    fineLines(
      fur(3, 44, 196, 40, 200, 80, 0, 22, 4, ["#7a4420", "#a4642c", "#120806"]) +
        fur(8, 20, 186, 150, 34, 150, 0, 24, 4, ["#7a4420", "#120806"]) +
        fur(9, 20, 376, 150, 34, 150, 0, 24, 4, ["#7a4420", "#120806"]) +
        oval(272, 200, 14, 8, CREAM) +
        oval(328, 200, 14, 8, CREAM) +
        dots(
          [
            [272, 200],
            [328, 200],
          ],
          7,
          COAL,
        ) +
        stroke("M250 184Q272 174 290 186M350 184Q328 174 310 186", 7, "#17100c") +
        stroke("M300 206 292 240Q300 248 310 240", 5, "#5a2410") +
        stroke("M276 270Q300 262 324 270", 7, "#4a1408") +
        stroke("M246 222 282 232M246 238 280 246M354 222 318 232M354 238 320 246", 6, "#f8f0dc") +
        stroke("M300 150V184", 8, "#f8f0dc") +
        dots([[300, 346]], 8, "#8c2a17") +
        dots(
          [
            [196, 356],
            [226, 340],
            [404, 356],
            [374, 340],
            [180, 386],
            [420, 386],
          ],
          7,
          "#f0dcb0",
        ) +
        stroke("M210 112 220 92M390 112 380 92", 5, "#17100c"),
    )
  );
};

const pointingTheWay = () => {
  const leader = person({
    size: 0.98,
    skin: "#8c2a17",
    light: "#e8804c",
    pelt: "#17100c",
    look: 1,
    hair: "long",
    hip: [138, 184],
    chest: [150, 106],
    head: [168, 48],
    arms: [
      [
        [110, 146],
        [128, 186],
      ],
      [
        [222, 92],
        [292, 76],
      ],
    ],
    legs: [
      [
        [118, 240],
        [96, 292],
        [120, 300],
      ],
      [
        [186, 226],
        [180, 286],
        [206, 294],
      ],
    ],
  });
  const crowd = Array.from({ length: 9 }, (unused, k) => {
    const row = k % 2;
    return posed({
      at: [306 + k * 34, 330 - row * 44 + (k % 3) * 5],
      size: 1.12,
      ...STANDING,
      look: -1,
      skin: ["#17100c", "#5a2010", "#17100c", "#7a3418"][k % 4],
      pelt: ["#c2401c", "#f8f0dc", "#8c2a17"][k % 3],
      arms: [
        [
          [14, -44],
          [18, -64],
        ],
        k % 3
          ? [
              [-12, -14],
              [-10, 2],
            ]
          : [
              [-10, -44],
              [-8, -64],
            ],
      ],
    });
  });
  return (
    spray(330, 150, 290, 170, "#fbecc0", 0.75) +
    pigment(
      `<g opacity=".75">${fill("M390 214 452 104 482 142 520 70 612 214Z", "#a4562c")}${fill("M500 106 520 70 542 106 530 118 518 104 508 118Z", "#fffaf0")}</g>` +
        shaded(
          fill("M-10 420V318C30 294 90 290 150 290 220 288 250 300 262 340L286 420Z", "#3a180e"),
          spray(120, 304, 130, 24, "#c87a40", 0.9),
        ) +
        leader.paint +
        crowd.filter((unused, k) => k % 2).join("") +
        crowd.filter((unused, k) => k % 2 === 0).join(""),
    ) +
    fineLines(
      leader.lines +
        stroke("M320 72H362M320 54 356 40M318 90 354 106", 7, "#8c2a17") +
        stroke("M60 330 90 360 80 400M170 320 180 370", 5, "#17100c"),
    )
  );
};

export const TECHS = {
  Chiefdom: { seed: 169, draw: rulerOverVillages },
  Chief: { seed: 170, draw: bisonCrown },
  Leadership: { seed: 171, draw: pointingTheWay },
};
