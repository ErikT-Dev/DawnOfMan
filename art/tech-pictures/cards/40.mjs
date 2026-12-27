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
  CREAM,
  strokes,
  fineLines,
} from "../paint.mjs";
import { limb, limbs, placed, around } from "../shapes.mjs";

const dryingBowls = () => {
  const bowl = (x, y, size, colour, light) =>
    placed(
      x,
      y,
      size,
      0,
      shaded(
        fill("M-116-46C-122 20-70 74 0 74S122 20 116-46Z", colour),
        spray(-54, -6, 60, 60, light, 0.9) + spray(66, 50, 70, 60, "#3a1008", 0.85),
      ) +
        oval(0, -46, 116, 27, "#4a180c") +
        oval(0, -40, 98, 18, "#2a0e08") +
        stroke("M-116-46C-110-80 110-80 116-46", 9, light),
    );
  const reach = [
    [
      [620, 60, 62],
      [540, 70, 48],
      [474, 92, 44],
    ],
    [
      [474, 86, 24],
      [434, 82, 19],
      [408, 96, 13],
    ],
    [
      [474, 98, 24],
      [430, 104, 19],
      [402, 118, 13],
    ],
    [
      [474, 110, 22],
      [440, 126, 18],
      [416, 138, 12],
    ],
  ];
  return (
    spray(300, 230, 320, 190, "#f8e4b0", 0.75) +
    hand(50, 60, 0.56, -10, "#8c2a17") +
    hand(124, 48, 0.48, 6, "#8c2a17") +
    pigment(
      fill("M10 380C120 366 480 366 590 380L596 396H4Z", "#5a3018") +
        bowl(300, 140, 0.94, "#b04a24", "#f0a070") +
        bowl(158, 306, 1.08, "#9a3c1c", "#e08a58") +
        bowl(442, 306, 1.08, "#b04a24", "#f0a070") +
        reach
          .map((points) =>
            limb(
              points.map(([x, y, width]) => [x, y, width + 7]),
              "#1c0a06",
            ),
          )
          .join("") +
        limbs(reach, "#6a2814") +
        oval(406, 104, 9, 7, "#d8c8b8"),
    ) +
    fineLines(
      dots(around(9, 158, 312, 92, 40, 0.35, 3), 6, "#5a1c0c") +
        dots(around(9, 442, 312, 92, 40, 0.35, 3), 6, "#5a1c0c") +
        dots(around(9, 300, 146, 80, 34, 0.35, 3), 5.4, "#5a1c0c") +
        stroke("M548 48 552 96M564 46 568 94", 4.4, CREAM) +
        dots(
          [
            [396, 134],
            [390, 152],
            [400, 168],
          ],
          4,
          "#5a7a88",
        ) +
        stroke("M286 372C296 366 306 366 314 372", 3, CREAM),
    )
  );
};

const shinCast = () => {
  const thigh = [
    [-30, 60, 120],
    [100, 98, 112],
    [214, 140, 94],
  ];
  const shin = [
    [214, 140, 92],
    [330, 222, 86],
    [452, 306, 54],
  ];
  const foot = [
    [452, 306, 54],
    [506, 322, 48],
    [566, 288, 28],
  ];
  const cast = [
    [250, 164, 116],
    [330, 222, 118],
    [416, 282, 88],
  ];
  const splint = (offX, offY) =>
    limb(
      [
        [232 + offX, 148 + offY, 17],
        [330 + offX, 220 + offY, 18],
        [440 + offX, 298 + offY, 16],
      ],
      "#6a3a1c",
    );
  const hands = (points) =>
    limb(
      points.map(([x, y, width]) => [x, y, width + 7]),
      "#1c0a06",
    ) + limb(points, "#4a1a0e");
  return (
    spray(300, 200, 320, 200, "#e8b880", 0.6) +
    hand(54, 340, 0.56, -10, "#8c2a17") +
    hand(548, 60, 0.56, 10, "#8c2a17") +
    pigment(
      shaded(
        limbs([thigh, shin, foot], "#c2682e"),
        spray(90, 60, 160, 50, "#f0a868", 0.9) + spray(120, 150, 170, 40, "#6a2410", 0.8),
      ) +
        fill("M-10 0H60C100 20 116 60 96 160L-10 140Z", "#17100c") +
        shaded(
          limb(cast, "#8a8a86"),
          spray(310, 170, 120, 60, "#e4e4de", 0.95) + spray(330, 290, 120, 50, "#3a3a3a", 0.8),
        ) +
        splint(24, -36) +
        splint(-26, 36) +
        [
          [568, 268, 12],
          [580, 282, 10],
          [586, 294, 9],
        ]
          .map(([x, y, size]) => oval(x, y, size, size * 0.8, "#c2682e"))
          .join("") +
        [
          [
            [180, 420, 60],
            [220, 340, 46],
            [262, 274, 36],
          ],
          [
            [262, 280, 22],
            [286, 254, 19],
            [304, 226, 14],
          ],
          [
            [256, 270, 22],
            [266, 240, 19],
            [282, 210, 14],
          ],
          [
            [274, 286, 21],
            [304, 270, 18],
            [326, 246, 13],
          ],
        ]
          .map(hands)
          .join("") +
        [
          [
            [540, 110, 60],
            [480, 140, 46],
            [432, 176, 38],
          ],
          [
            [436, 170, 22],
            [404, 180, 18],
            [378, 198, 13],
          ],
          [
            [438, 184, 22],
            [414, 202, 18],
            [392, 220, 13],
          ],
        ]
          .map(hands)
          .join("") +
        limb(
          [
            [470, 402, 13],
            [524, 380, 14],
            [592, 352, 13],
          ],
          "#6a3a1c",
        ) +
        limb(
          [
            [580, 334, 13],
            [600, 372, 14],
          ],
          "#6a3a1c",
        ),
    ) +
    fineLines(
      [
        [262, 172],
        [300, 200],
        [340, 228],
        [380, 256],
        [414, 280],
      ]
        .map(
          ([x, y]) =>
            stroke(`M${x + 38} ${y - 54}L${x - 34} ${y + 52}`, 8, "#f0e2c0") +
            stroke(`M${x + 44} ${y - 50}L${x - 28} ${y + 56}`, 2.6, "#5a3a20"),
        )
        .join("") +
        stroke("M548 272 558 264M556 282 568 274", 4, "#5a1a0c") +
        stroke("M150 66 126 158M168 72 144 164", 5, CREAM) +
        stroke("M498 112 512 140M514 106 528 134", 4.4, CREAM) +
        strokes(tufts(4, 14, 4, 30, 80, 100, 0, 14), 3, "#8a5426"),
    )
  );
};

const treadingClay = () => {
  const leg = (x, look, colour, light) => {
    const parts =
      limb(
        [
          [x - look * 14, -20, 84],
          [x - look * 4, 120, 74],
          [x, 226, 50],
          [x + look * 4, 262, 54],
        ],
        colour,
      ) +
      limb(
        [
          [x, 258, 56],
          [x + look * 48, 274, 48],
          [x + look * 104, 288, 38],
        ],
        colour,
      );
    const toes = [0, 1, 2, 3, 4]
      .map((k) => oval(x + look * (132 - k * 11), 286 + k * 5, 11 - k * 0.8, 9, colour))
      .join("");
    return shaded(parts + toes, spray(x + look * 12, 120, 40, 150, light, 0.85));
  };
  const jar = shaded(
    fill("M-34-62H34L28-42C62-26 66 24 34 54H-34C-66 24-62-26-28-42Z", "#e8b860"),
    spray(-18, -10, 34, 50, "#fbe4a8", 0.9),
  );
  return (
    spray(290, 200, 320, 200, "#e8a058", 0.45) +
    hand(40, 60, 0.54, -10, "#d8a060") +
    hand(556, 60, 0.54, 10, "#d8a060") +
    pigment(
      fill(
        "M10 372C30 300 110 268 200 276S400 262 480 280 580 326 592 372C520 402 90 402 10 372Z",
        "#4a4e54",
      ) +
        shaded(
          fill(
            "M20 352C40 290 120 262 200 270S400 254 476 272 568 312 580 352C500 380 100 380 20 352Z",
            "#a4a8a8",
          ),
          spray(180, 290, 200, 30, "#eceee8", 0.9) + spray(420, 350, 200, 40, "#5a5e64", 0.8),
        ) +
        oval(196, 300, 106, 26, "#5a5e64") +
        oval(404, 312, 112, 28, "#5a5e64") +
        leg(150, 1, "#d8843f", "#f8c080") +
        leg(356, 1, "#e09a54", "#fbd09a") +
        fill(
          "M118 288C150 308 220 316 292 304 270 330 140 330 108 304ZM322 300C350 322 430 330 502 316 480 344 340 344 310 316Z",
          "#a4a8a8",
        ) +
        placed(544, 226, 0.84, 0, jar) +
        [
          [54, 260, 22],
          [86, 240, 17],
          [36, 232, 15],
        ]
          .map(([x, y, size]) => stone(x, y, size, size * 0.8, "#7a7e80", "#dcdcd4"))
          .join(""),
    ) +
    fineLines(
      stroke("M112 150H180M114 166H178M320 150H388M322 166H386", 5, CREAM) +
        stroke("M514 210H574M516 224H572", 4, "#8c2a17") +
        dots(
          [
            [90, 220],
            [120, 236],
            [228, 226],
            [252, 244],
            [300, 230],
            [296, 254],
            [452, 236],
            [474, 250],
            [500, 262],
          ],
          6,
          "#c4c8c4",
        ) +
        stroke(
          "M60 340Q90 330 120 342M240 350Q280 340 320 354M440 352Q470 342 510 348",
          4,
          "#5a5e64",
        ),
    )
  );
};

export const TECHS = {
  Earthenware: { seed: 115, draw: dryingBowls },
  "Bone Clay Cast": { seed: 116, draw: shinCast },
  Clay: { seed: 117, draw: treadingClay },
};
