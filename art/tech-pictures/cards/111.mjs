import { face, painted } from "../figures.mjs";
import { tufts } from "../fur.mjs";
import { stroke, fill, spray, dots, pigment, COAL, fineLines } from "../paint.mjs";
import { within, placed } from "../shapes.mjs";
import { rimmed, rimmedLimbs, inked } from "../small_parts.mjs";
import { puffs } from "../workshop_parts.mjs";

const bollsIntoCloth = () => {
  const boll = (x, y, size, turn) =>
    placed(
      x,
      y,
      size,
      turn,
      rimmed(
        [
          [0, 40, 12],
          [4, 90, 12],
          [-6, 150, 10],
        ],
        "#8a5a2c",
        COAL,
        6,
      ) +
        [-64, -22, 22, 64]
          .map((leaf) =>
            placed(
              0,
              26,
              1,
              leaf,
              inked("M-14 0C-26-34-12-62 0-78 12-62 26-34 14 0Z", "#a4682c", "", 7),
            ),
          )
          .join("") +
        puffs(
          [
            [-34, -8, 28],
            [34, -8, 28],
            [0, -36, 32],
            [0, 4, 30],
          ],
          "#fffaf0",
        ) +
        spray(-10, -30, 40, 26, "#ffffff", 0.9),
    );
  const cloth =
    "M322 176C390 160 500 160 600 182V400C520 384 430 414 340 396 326 330 330 250 322 176Z";
  return (
    spray(180, 190, 220, 190, "#8a5a34", 0.7) +
    pigment(
      inked(cloth, "#24508c", spray(400, 220, 90, 90, "#6a9ad8", 0.8), 11) +
        within(
          fill(cloth, COAL),
          [206, 268, 330]
            .map(
              (y) =>
                stroke(`M310 ${y}C400 ${y - 14} 500 ${y - 10} 612 ${y + 6}`, 17, "#f4e8d0") +
                stroke(`M310 ${y + 24}C400 ${y + 10} 500 ${y + 14} 612 ${y + 30}`, 8, "#d8442a"),
            )
            .join(""),
        ) +
        boll(92, 96, 1.05, -8) +
        boll(236, 128, 0.95, 12) +
        boll(116, 286, 1, -14),
    ) +
    fineLines(
      stroke(
        "M130 86C210 40 280 60 330 178M270 116C320 110 350 130 372 172M158 280C230 300 290 240 330 214M150 262C220 250 280 200 326 192",
        6,
        "#fbf4e2",
      ) +
        Array.from({ length: 13 }, (unused, k) =>
          stroke(`M${346 + k * 20} ${394 - Math.sin(k / 3) * 6}l-3 18`, 5, "#f4e8d0"),
        ).join("") +
        stroke("M72 82Q92 92 90 112M112 84Q98 96 98 112M218 114Q236 124 234 142", 4, "#c8b8a0"),
    )
  );
};

const sharedBlanket = () => {
  const cover =
    "M176 178C290 146 440 150 560 186 584 250 584 320 566 380 440 398 290 396 170 372 190 300 190 240 176 178Z";
  const sleeper = (y, skin, hair, light) =>
    face({ at: [104, y], size: 1.4, turn: -90, isFront: true, skin, light, hair });
  const sleepers = [
    sleeper(222, "#e08a4c", "long", "#ffc890"),
    sleeper(322, "#8a4020", "short", "#d88850"),
  ];
  const stripes = ["#f4e4c0", "#1f7a78", "#f0b840", "#17100c", "#f4e4c0", "#1f7a78", "#f0b840"];
  return (
    spray(300, 270, 320, 190, "#2a0c08", 0.8) +
    pigment(
      inked(
        "M12 176C60 150 160 152 196 172V384C150 398 60 398 14 378 0 310 0 240 12 176Z",
        "#d8b080",
        spray(70, 200, 60, 60, "#fff0d0", 0.8),
        10,
      ) +
        painted(sleepers) +
        [
          [566, 214],
          [566, 256],
          [562, 308],
          [560, 350],
        ]
          .map(([x, y], k) =>
            rimmed(
              [
                [x - 20, y, 26],
                [x + 14, y - 4, 24],
                [x + 22, y - 18, 16],
              ],
              k < 2 ? "#e08a4c" : "#8a4020",
              COAL,
              7,
            ),
          )
          .join("") +
        inked(cover, "#c83a20", "", 12) +
        within(
          fill(cover, COAL),
          stripes
            .map((colour, k) =>
              stroke(
                `M${222 + k * 52} 130C${244 + k * 52} 220 ${242 + k * 52} 320 ${218 + k * 52} 410`,
                25,
                colour,
              ),
            )
            .join("") +
            spray(340, 226, 170, 40, "#fff0d0", 0.5) +
            spray(340, 326, 170, 34, "#fff0d0", 0.4) +
            spray(360, 276, 220, 20, "#17100c", 0.7),
        ) +
        inked(
          "M474 24C520 30 536 82 500 108 480 122 452 118 440 104 476 104 496 60 474 24Z",
          "#fbf0d0",
          "",
          7,
        ),
    ) +
    fineLines(
      stroke("M176 182C192 240 192 300 172 368", 9, "#fbf0d8") +
        dots(
          [
            [380, 50],
            [560, 60],
            [320, 96],
            [240, 40],
            [410, 116],
            [580, 130],
          ],
          5,
          "#fbf0d0",
        ) +
        [222, 322]
          .map((y) =>
            stroke(
              `M106 ${y - 22}Q114 ${y - 14} 106 ${y - 6}M106 ${y + 6}Q114 ${y + 14} 106 ${y + 22}M134 ${y - 9}Q142 ${y} 134 ${y + 9}`,
              5,
              "#2a120a",
            ),
          )
          .join(""),
    )
  );
};

const yearTree = () => {
  const crown = (rim) =>
    puffs(
      [
        [150, 160, 76],
        [220, 92, 74],
        [300, 70, 66],
        [380, 92, 74],
        [450, 160, 76],
        [230, 180, 70],
        [370, 180, 70],
        [300, 150, 80],
      ],
      "#17100c",
      COAL,
      rim,
    );
  const wedges = [
    ["M300 400H60V-20H124Z", "#f4f8fc", "#9cc0dc"],
    ["M300 400 124-20H300Z", "#f0a0b8", "#fbe0e8"],
    ["M300 400V-20H476Z", "#5a9a3c", "#f8d83c"],
    ["M300 400 476-20H560V400Z", "#e8782c", "#a8281a"],
  ];
  return (
    spray(80, 120, 160, 200, "#6a90b8", 0.7) +
    spray(520, 120, 160, 200, "#d8a040", 0.7) +
    pigment(
      fill(
        "M-10 366C60 340 140 344 200 352V420H-10Z",
        "#f4f8fc",
        `stroke="${COAL}" stroke-width="7"`,
      ) +
        fill("M200 352H300V420H190Z", "#8ab85a") +
        fill("M300 352H400L410 420H300Z", "#d8b040") +
        fill("M400 352C470 344 540 340 612 366V420H400Z", "#8a4020") +
        rimmedLimbs(
          [
            [
              [300, 384, 62],
              [300, 290, 40],
              [300, 180, 30],
            ],
            [
              [300, 280, 26],
              [220, 210, 20],
              [160, 170, 12],
            ],
            [
              [300, 280, 26],
              [380, 210, 20],
              [440, 170, 12],
            ],
          ],
          "#5a3018",
          COAL,
          10,
        ) +
        crown(8) +
        within(crown(0), wedges.map(([d, colour]) => fill(d, colour)).join("")) +
        rimmedLimbs(
          [
            [
              [300, 384, 58],
              [300, 300, 38],
              [300, 200, 22],
            ],
            [
              [300, 288, 22],
              [226, 210, 16],
              [180, 170, 9],
            ],
            [
              [300, 288, 22],
              [374, 210, 16],
              [420, 170, 9],
            ],
            [
              [300, 230, 16],
              [270, 150, 9],
            ],
            [
              [300, 230, 16],
              [334, 150, 9],
            ],
          ],
          "#5a3018",
          COAL,
          6,
        ) +
        placed(
          96,
          340,
          0.72,
          0,
          inked("M0-58 48 22H-48Z", "#c8783c", "", 11) + fill("M0-20 14 22H-14Z", COAL),
        ) +
        placed(
          510,
          340,
          0.72,
          0,
          inked("M0-58 48 22H-48Z", "#e8b858", "", 11) + fill("M0-20 14 22H-14Z", COAL),
        ),
    ) +
    fineLines(
      wedges
        .map(([d, , mark], k) =>
          within(
            crown(0),
            within(
              fill(d, COAL),
              dots(
                tufts(40 + k, 34, 70, 0, 460, 240, 0, 0).map(([x, y]) => [x, y]),
                7,
                mark,
              ),
            ),
          ),
        )
        .join("") +
        dots(
          [
            [30, 60],
            [60, 130],
            [36, 210],
            [70, 270],
            [100, 30],
            [130, 270],
            [24, 300],
          ],
          6,
          "#ffffff",
        ) +
        [
          [540, 60, 20],
          [570, 150, -30],
          [530, 260, 50],
          [580, 290, 10],
          [474, 290, -20],
          [560, 220, 80],
        ]
          .map(([x, y, turn]) =>
            placed(x, y, 1, turn, fill("M-14 0Q0-14 14 0 0 14-14 0Z", "#c8401c")),
          )
          .join(""),
    )
  );
};

export const TECHS = {
  "Cotton Cloth": { seed: 328, draw: bollsIntoCloth },
  Blanket: { seed: 329, draw: sharedBlanket },
  "Seasonal Life": { seed: 330, draw: yearTree },
};
