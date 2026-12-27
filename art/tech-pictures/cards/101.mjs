import { H, stroke, fill, spray, oval, pigment, COAL, strokes, fineLines } from "../paint.mjs";
import { limb, within, placed, around } from "../shapes.mjs";
import { rimmed, inked } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";

const archerAndTarget = () => {
  const archer = inPose("standing", {
    at: [150, 244],
    size: 1.08,
    skin: "#5a1f12",
    light: "#c06838",
    pelt: "#17100c",
    hair: "bun",
    arms: [
      [
        [60, -86],
        [112, -96],
      ],
      [
        [-30, -96],
        [22, -100],
      ],
    ],
  });
  const rings = [
    ["#17100c", 106],
    ["#f4e6c0", 95],
    ["#c8281a", 72],
    ["#f4e6c0", 48],
    ["#c8281a", 25],
  ];
  const hit = (x, y) =>
    rimmed(
      [
        [x, y, 7],
        [x - 78, y - 14, 7],
      ],
      "#f8e8c0",
      COAL,
      5,
    ) +
    rimmed(
      [
        [x - 64, y - 12, 12],
        [x - 84, y - 26, 5],
      ],
      "#1f8a84",
      COAL,
      4,
    ) +
    rimmed(
      [
        [x - 64, y - 12, 12],
        [x - 88, y - 4, 5],
      ],
      "#1f8a84",
      COAL,
      4,
    );
  return (
    spray(300, 210, 330, 210, "#8c4a1c", 0.6) +
    pigment(
      fill("M-10 392C200 380 420 396 612 386V420H-10Z", "#5a3418") +
        rimmed(
          [
            [424, 396, 15],
            [470, 90, 13],
          ],
          "#8c4a1c",
          COAL,
          6,
        ) +
        rimmed(
          [
            [560, 396, 15],
            [510, 90, 13],
          ],
          "#8c4a1c",
          COAL,
          6,
        ) +
        rings.map(([colour, r]) => oval(490, 200, r * 0.86, r, colour)).join("") +
        hit(498, 192) +
        hit(470, 238) +
        hit(526, 236) +
        archer.paint +
        rimmed(
          [
            [250, 34, 9],
            [276, 62, 16],
            [272, 136, 20],
            [276, 210, 16],
            [250, 240, 9],
          ],
          "#e0a040",
          COAL,
          8,
        ) +
        rimmed(
          [
            [166, 136, 7],
            [326, 136, 7],
          ],
          "#fbf0d0",
          COAL,
          5,
        ) +
        inked("M322 120 352 136 322 152Z", "#5a6a78", "", 6) +
        limb(
          [
            [262, 138, 21],
            [278, 138, 21],
          ],
          "#5a1f12",
        ) +
        rimmed(
          [
            [100, 190, 26],
            [70, 260, 28],
          ],
          "#c87838",
          COAL,
          7,
        ) +
        rimmed(
          [
            [106, 170, 7],
            [118, 140, 9],
          ],
          "#1f8a84",
          COAL,
          4,
        ) +
        rimmed(
          [
            [96, 168, 7],
            [92, 138, 9],
          ],
          "#1f8a84",
          COAL,
          4,
        ),
    ) +
    fineLines(
      archer.lines +
        stroke("M250 34 170 136 250 240", 5, "#fffaf0") +
        strokes(
          around(16, 490, 200, 70, 80).map(([x, y], k) => [
            x,
            y,
            Math.cos((k / 16) * 6.283) * 8,
            Math.sin((k / 16) * 6.283) * 8,
          ]),
          4,
          "#a87420",
        ),
    )
  );
};

const featheredTail = () => {
  const vane = (side) => {
    const area = `M-60 ${side * 8}C-40 ${side * 60} 0 ${side * 96} 60 ${side * 98}L300 ${side * 92}C340 ${side * 70} 356 ${side * 40} 366 ${side * 8}Z`;
    return inked(
      area,
      "#fbf4e2",
      within(
        fill(area, "#000"),
        [0, 90, 180, 270]
          .map((x) => fill(`M${x} 0H${x + 36}L${x - 4} ${side * 110}H${x - 40}Z`, "#17100c"))
          .join("") +
          fill(`M-100 0H-30L-40 ${side * 110}H-110Z`, "#c8281a") +
          spray(150, side * 20, 260, 26, "#c89858", 0.7),
      ),
      10,
    );
  };
  const barbs = Array.from({ length: 24 }, (unused, k) => [22 + k * 11.6, 0]).flatMap(([x]) => [
    [x + 12, 14, -26, 62],
    [x + 12, -14, -26, -62],
  ]);
  return (
    spray(300, 200, 330, 200, "#c98a3c", 0.75) +
    pigment(
      placed(
        176,
        246,
        1,
        -22,
        rimmed(
          [
            [-130, 0, 26],
            [470, 0, 24],
          ],
          "#d8843c",
          COAL,
          10,
        ) +
          vane(-1) +
          vane(1) +
          rimmed(
            [
              [-60, 0, 22],
              [366, 0, 22],
            ],
            "#f0b868",
            COAL,
            9,
          ) +
          inked("M-160-17H-110V17H-160L-138 0Z", "#d8843c", "", 9) +
          [-96, -84, -72, 378, 390, 402, 414]
            .map((x) =>
              rimmed(
                [
                  [x, -15, 9],
                  [x + 4, 15, 9],
                ],
                "#c8281a",
                COAL,
                5,
              ),
            )
            .join(""),
      ) +
        inked("M44 60H124L114 122H54Z", "#8c4a28", spray(66, 90, 20, 30, "#d89060", 0.8), 8) +
        oval(84, 60, 42, 13, COAL) +
        oval(84, 60, 34, 8, "#e8b040") +
        rimmed(
          [
            [96, 56, 7],
            [128, 10, 8],
          ],
          "#f0dcb0",
          COAL,
          5,
        ) +
        oval(520, 330, 36, 36, COAL) +
        oval(520, 330, 29, 29, "#c8281a") +
        rimmed(
          [
            [490, 350, 6],
            [440, 380, 6],
            [380, 366, 6],
          ],
          "#c8281a",
          COAL,
          4,
        ),
    ) +
    fineLines(
      placed(176, 246, 1, -22, strokes(barbs, 3, "#b89060")) +
        stroke(
          "M498 316Q520 304 542 318M494 330Q520 318 547 332M498 346Q520 334 544 346",
          4,
          "#5a100a",
        ),
    )
  );
};

const strungBow = () => {
  const quiver = () =>
    [
      [-16, -84],
      [2, -96],
      [20, -82],
    ]
      .map(
        ([x, y]) =>
          rimmed(
            [
              [x * 0.6, -40, 7],
              [x, y, 7],
            ],
            "#e8c888",
            COAL,
            5,
          ) +
          rimmed(
            [
              [x, y + 22, 13],
              [x, y - 8, 13],
            ],
            x === 2 ? "#c8281a" : "#1f7a78",
            COAL,
            5,
          ),
      )
      .join("") +
    inked(
      "M-30-44H34L26 96C10 106-10 106-22 96Z",
      "#a4602c",
      spray(-10, 0, 20, 60, "#e8b070", 0.9),
      9,
    ) +
    rimmed(
      [
        [-28, -24, 11],
        [30, -24, 11],
      ],
      "#f4e6c8",
      COAL,
      5,
    );
  return (
    spray(270, 210, 300, 210, "#d8a868", 0.65) +
    pigment(
      stroke("M106 34 106 376", 11, COAL) +
        stroke("M106 34 106 376", 5, "#f4e6c8") +
        rimmed(
          [
            [84, 22, 13],
            [106, 34, 17],
            [184, 54, 27],
            [268, 124, 33],
            [292, 205, 38],
            [268, 286, 33],
            [184, 356, 27],
            [106, 376, 17],
            [84, 388, 13],
          ],
          "#a4401c",
          COAL,
          12,
        ) +
        [168, 184, 200, 216, 232]
          .map((y) =>
            rimmed(
              [
                [272, y + 5, 12],
                [312, y, 12],
              ],
              "#f0c040",
              COAL,
              5,
            ),
          )
          .join("") +
        rimmed(
          [
            [60, 206, 12],
            [480, 206, 12],
          ],
          "#e8b868",
          COAL,
          8,
        ) +
        inked(
          "M470 172 554 206 470 240 484 206Z",
          "#4a5a68",
          spray(494, 194, 30, 20, "#d8e8f0", 0.95),
          9,
        ) +
        inked(
          "M52 200 28 166H96L122 200ZM52 212 28 246H96L122 212Z",
          "#1f7a78",
          spray(80, 180, 40, 12, "#58b8b0", 0.9),
          8,
        ) +
        rimmed(
          [
            [458, 192, 9],
            [466, 220, 9],
          ],
          "#c8281a",
          COAL,
          5,
        ) +
        placed(498, 332, 0.62, 18, quiver()) +
        rimmed(
          [
            [380, 84, 9],
            [420, 50, 9],
            [476, 54, 9],
            [490, 96, 9],
            [450, 126, 9],
            [396, 112, 9],
            [392, 72, 9],
            [440, 40, 9],
            [500, 66, 9],
          ],
          "#f4e0b0",
          COAL,
          5,
        ),
    ) +
    fineLines(
      stroke("M136 46 150 34M204 70 220 54M136 364 150 376M204 340 220 356", 6, "#f4e0b0") +
        stroke("M172 72Q236 108 262 160M262 254Q236 304 172 340", 5, "#e08850"),
    )
  );
};

export const TECHS = {
  Archery: { seed: 298, draw: archerAndTarget },
  "Feather Ends": { seed: 299, draw: featheredTail },
  "Bow and Arrow": { seed: 300, draw: strungBow },
};
