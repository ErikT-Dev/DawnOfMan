import { pointsAlong } from "../crafts.mjs";
import { tufts } from "../fur.mjs";
import {
  H,
  stroke,
  fill,
  spray,
  oval,
  pigment,
  COAL,
  CREAM,
  strokes,
  fineLines,
} from "../paint.mjs";
import { placed } from "../shapes.mjs";
import { rimmed, rimmedLimbs, inked, posed, STANDING } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";
import { sheep } from "../field_parts.mjs";

const windingWall = () => {
  const spine = pointsAlong([
    [-20, 372],
    [110, 350],
    [250, 318],
    [330, 262],
    [280, 206],
    [230, 170],
    [280, 128],
    [366, 108],
    [440, 78],
  ]);
  const colours = ["#d8c8a8", "#a89880", "#f0e4c8", "#c0a070"];
  const spots = spine.reduce((kept, [x, y], k) => {
    const size = 0.26 + 1.05 * (1 - k / spine.length) ** 1.2;
    const last = kept[kept.length - 1];
    return last && Math.hypot(x - last.x, y - last.y) < 47 * last.size
      ? kept
      : [...kept, { x, y, size, k: kept.length }];
  }, []);
  const stones = [...spots]
    .reverse()
    .flatMap(({ x, y, size, k }) =>
      [0, 1, 2].map((row) => {
        const wide = 24 + ((k * 7 + row * 5) % 4) * 2.4;
        const tall = 15 + ((k * 5 + row * 3) % 3) * 2;
        const [atX, atY] = [x + (row % 2) * 23 * size, y + 14 - row * 31 * size];
        return `<rect x="${atX - wide * size}" y="${atY - tall * size}" width="${wide * 2 * size}" height="${tall * 2 * size}" rx="${11 * size}" fill="${colours[(k * 3 + row * 2 + (k % 3)) % 4]}" stroke="${COAL}" stroke-width="${3 + 5 * size}"/>`;
      }),
    )
    .join("");
  const waller = inPose("kneeling", {
    at: [470, 302],
    size: 0.86,
    look: -1,
    skin: "#7a2c18",
    light: "#d07040",
    pelt: "#17100c",
    hair: "short",
    arms: [
      [
        [42, -48],
        [84, -40],
      ],
      [
        [36, -30],
        [84, -22],
      ],
    ],
  });
  return (
    pigment(
      fill("M-10-10H612V200H-10Z", "#e8b468") +
        fill("M-10 190C120 120 260 60 440 70 520 74 580 110 612 130V420H-10Z", "#6a7a30") +
        fill("M330 260C420 230 520 220 612 236V420H-10V380C120 380 280 340 330 260Z", "#8a9438") +
        fill(
          "M-10 190C60 150 140 120 200 104 160 170 200 220 250 250 200 300 100 320-10 336Z",
          "#55682a",
        ),
    ) +
    pigment(
      stones +
        waller.paint +
        oval(384, 284, 31, 22, COAL) +
        oval(384, 284, 25, 16, "#f0e4c8") +
        [
          [380, 378],
          [424, 390],
          [350, 394],
          [566, 384],
        ]
          .map(([x, y]) => oval(x, y, 24, 14, COAL) + oval(x, y, 19, 10, "#c0a070"))
          .join("") +
        sheep(96, 196, 0.24, 1, { wool: "#fbf4e2", skin: "#17100c", curl: "#a88464" }).paint +
        sheep(150, 226, 0.26, -1, { wool: "#fbf4e2", skin: "#17100c", curl: "#a88464" }).paint +
        rimmedLimbs(
          [
            [
              [60, 292, 5],
              [90, 286, 13],
              [124, 288, 12],
              [140, 280, 11],
            ],
            [
              [96, 288, 6],
              [92, 302, 5],
            ],
            [
              [120, 288, 6],
              [128, 302, 5],
            ],
          ],
          "#2f8a58",
          COAL,
          5,
        ),
    ) +
    fineLines(
      waller.lines +
        strokes(tufts(7, 34, 350, 236, 240, 150, 2, -14), 4, "#c0c860") +
        oval(142, 278, 2.5, 2.5, CREAM),
    )
  );
};

const steppedQuarry = () => {
  const levels = [
    [330, 408, 40],
    [252, 330, 120],
    [174, 252, 210],
    [96, 174, 300],
    [24, 96, 396],
  ];
  const steps = levels.map(
    ([top, bottom, x], k) =>
      inked(
        `M${x} ${top + 14} ${x + 34} ${top - 14}H620V${bottom + 6}H${x}Z`,
        k % 2 ? "#c88a48" : "#d89c58",
        "",
        9,
      ) + fill(`M${x + 6} ${top + 12} ${x + 36} ${top - 9}H620V${top + 12}Z`, "#fbe6b8"),
  );
  const joints = levels
    .map(([top, bottom, x], k) =>
      Array.from(
        { length: 7 },
        (unused, j) => `M${x + 74 + j * 78 - (k % 2) * 30} ${top + 18}V${bottom - 12}`,
      ).join(""),
    )
    .join("");
  const worker = (x, y, look, skin) =>
    posed({
      ...STANDING,
      at: [x, y],
      size: 1.1,
      look,
      skin,
      pelt: "#17100c",
      arms: [
        [
          [18, -40],
          [30, -56],
        ],
        [
          [16, -30],
          [32, -50],
        ],
      ],
    });
  const tool = (x, y, look) =>
    placed(
      x,
      y,
      1,
      0,
      rimmed(
        [
          [22, -44, 6],
          [36, -74, 6],
        ],
        "#8c4a1c",
        COAL,
        4,
      ) +
        rimmed(
          [
            [22, -80, 10],
            [50, -70, 10],
          ],
          "#5a6a78",
          COAL,
          4,
        ),
      look,
    );
  return (
    spray(180, 130, 240, 180, "#e8c890", 0.7) +
    pigment(
      steps.reverse().join("") +
        stroke(joints, 7, "#7a3e18") +
        inked("M262 162 286 144H352V206H262Z", "#f4e6c8", "", 8) +
        worker(214, 202, 1, "#8c2a17") +
        tool(214, 202, 1) +
        worker(400, 66, -1, "#8c2a17") +
        tool(400, 66, -1) +
        inked("M24 296 44 278H142V346H24Z", "#f4e6c8", "", 9) +
        rimmed(
          [
            [4, 344, 12],
            [24, 366, 15],
            [170, 366, 15],
          ],
          "#8c4a1c",
          COAL,
          6,
        ) +
        worker(214, 350, -1, "#17100c") +
        rimmed(
          [
            [184, 296, 6],
            [150, 330, 6],
          ],
          "#e8b040",
          COAL,
          4,
        ) +
        rimmed(
          [
            [404, 134, 13],
            [408, 160, 6],
          ],
          "#5a3418",
          COAL,
          5,
        ) +
        rimmed(
          [
            [444, 134, 13],
            [448, 160, 6],
          ],
          "#5a3418",
          COAL,
          5,
        ) +
        rimmed(
          [
            [484, 134, 13],
            [488, 160, 6],
          ],
          "#5a3418",
          COAL,
          5,
        ),
    ) +
    fineLines(stroke("M44 282V342M286 148V202", 5, "#b08850"))
  );
};

const spiralInSlab = () => {
  const spiral = pointsAlong(
    Array.from({ length: 22 }, (unused, k) => [
      212 + Math.cos(k * 0.72 + 3.13) * (12 + k * 5.6),
      232 + Math.sin(k * 0.72 + 3.13) * (11 + k * 5.1),
    ]),
  );
  const [tipX, tipY] = spiral[spiral.length - 1];
  const path = `M${spiral.map(([x, y]) => `${x} ${y}`).join("L")}`;
  return (
    spray(280, 220, 320, 210, "#b87a40", 0.6) +
    pigment(
      inked(
        "M50 80C140 54 280 60 372 82 392 170 390 300 372 390 270 408 140 404 48 388 30 290 32 170 50 80Z",
        "#d8c4a0",
        spray(140, 130, 160, 100, "#fbf0d8", 0.9),
        12,
      ) +
        stroke(path, 20, "#5a2814") +
        stroke(path, 9, "#17100c") +
        placed(
          tipX,
          tipY,
          0.78,
          58,
          inked(
            "M0 0-24-34-19-116H19L24-34Z",
            "#7a8a94",
            spray(-8, -70, 14, 60, "#e4eef4", 0.95),
            9,
          ) +
            rimmed(
              [
                [0, -116, 42],
                [0, -184, 38],
              ],
              "#c87838",
              COAL,
              9,
            ) +
            rimmed(
              [
                [-20, -124, 11],
                [20, -124, 11],
              ],
              "#c8281a",
              COAL,
              5,
            ) +
            rimmed(
              [
                [-18, -140, 11],
                [18, -140, 11],
              ],
              "#c8281a",
              COAL,
              5,
            ) +
            inked(
              "M-54-206H54L62-290H-62Z",
              "#a4602c",
              spray(-20, -250, 40, 40, "#e8b070", 0.9),
              9,
            ),
        ) +
        [
          [416, 300, 20],
          [452, 340, -14],
          [410, 370, 40],
          [500, 380, 10],
          [540, 330, 60],
          [486, 300, -30],
        ]
          .map(([x, y, turn]) =>
            placed(x, y, 1, turn, inked("M-14 8 0-14 16 6Z", "#d8c4a0", "", 6)),
          )
          .join(""),
    ) +
    fineLines(
      stroke(path, 3.4, "#fbe0a8") +
        strokes(
          [
            [tipX + 14, tipY + 18, 22, 10],
            [tipX + 4, tipY + 26, 8, 22],
            [tipX - 22, tipY - 18, -16, -14],
          ],
          5,
          "#fbf0d8",
        ) +
        stroke("M60 110H92M60 124H84M330 380H362", 5, "#a88a60"),
    )
  );
};

export const TECHS = {
  "Dry Walling": { seed: 301, draw: windingWall },
  Quarry: { seed: 302, draw: steppedQuarry },
  "Carving Tool": { seed: 303, draw: spiralInSlab },
};
