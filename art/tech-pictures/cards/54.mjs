import { person } from "../figures.mjs";
import { tufts } from "../fur.mjs";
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
import { limb, limbs, placed } from "../shapes.mjs";
import { posed, RUNNING } from "../small_parts.mjs";

const fourWays = () => {
  const leader = person({
    size: 0.86,
    skin: "#7a2614",
    light: "#d8784a",
    pelt: "#e8b050",
    hair: "bun",
    isFront: true,
    hip: [300, 246],
    chest: [300, 176],
    head: [300, 120],
    arms: [
      [
        [244, 172],
        [204, 136],
      ],
      [
        [356, 172],
        [396, 136],
      ],
    ],
    legs: [
      [
        [284, 290],
        [280, 330],
        [264, 338],
      ],
      [
        [316, 290],
        [320, 330],
        [336, 338],
      ],
    ],
  });
  const walker = (x, y, look, pelt, load) =>
    posed({
      at: [x, y],
      size: 0.92,
      look,
      skin: COAL,
      pelt,
      legs: [
        [
          [12, 18],
          [12, 40],
        ],
        [
          [-8, 18],
          [-20, 38],
        ],
      ],
      arms: [
        [
          [14, -14],
          [24, -24],
        ],
      ],
    }) + (load ? placed(x - look * 17, y - 30, 1, 0, oval(0, 0, 13, 17, load)) : "");
  const arrow = (points, tip, turn, colour) =>
    limb(
      points.map(([x, y]) => [x, y, 13]),
      colour,
    ) + placed(tip[0], tip[1], 1, turn, fill("M-14-24 24 0-14 24-6 0Z", colour));
  const groups = [
    [-1, 96, "#c2401c"],
    [1, 96, "#1f6a70"],
    [-1, 296, "#d8902c"],
    [1, 296, "#8c2a17"],
  ];
  return (
    spray(300, 200, 220, 200, "#f4cc90", 0.95) +
    pigment(
      `<ellipse cx="300" cy="346" rx="66" ry="17" fill="none" stroke="#5a2414" stroke-width="9" stroke-dasharray="4 17" stroke-linecap="round"/>` +
        arrow(
          [
            [232, 108],
            [190, 40],
            [70, 26],
          ],
          [44, 26],
          180,
          "#c2401c",
        ) +
        arrow(
          [
            [368, 108],
            [410, 40],
            [530, 26],
          ],
          [556, 26],
          0,
          "#1f6a70",
        ) +
        arrow(
          [
            [240, 300],
            [200, 368],
            [70, 380],
          ],
          [44, 380],
          180,
          "#d8902c",
        ) +
        arrow(
          [
            [360, 300],
            [400, 368],
            [530, 380],
          ],
          [556, 380],
          0,
          "#8c2a17",
        ) +
        groups
          .map(([look, y, colour], k) =>
            [66, 124, 178]
              .map((away, n) =>
                walker(
                  300 + look * (away + 78),
                  y + 16,
                  look,
                  colour,
                  k > 1 && n !== 1 ? "#a4602c" : "",
                ),
              )
              .join(""),
          )
          .join("") +
        leader.paint,
    ) +
    fineLines(
      leader.lines +
        groups
          .slice(0, 2)
          .map(([look], k) =>
            [66, 124, 178]
              .map((away) =>
                stroke(`M${300 + look * (away + 102)} ${132}V${50}`, 5, k ? "#8c2a17" : "#5a2414"),
              )
              .join(""),
          )
          .join(""),
    )
  );
};

const drivenBoar = () => {
  const hunters = [
    [236, 88, 12],
    [150, 102, 4],
    [84, 170, 0],
    [64, 256, 0],
    [110, 338, -6],
  ];
  const hide = "#24140f";
  return (
    spray(360, 230, 260, 170, "#f8d49c", 0.8) +
    pigment(
      shaded(
        fill(
          "M430-10H610V420H400C430 390 500 380 530 340 560 290 540 200 520 150 500 90 450 60 430-10Z",
          "#5a2a1c",
        ),
        spray(530, 60, 60, 90, "#c87848", 0.8) + spray(580, 300, 50, 120, "#c87848", 0.6),
      ) +
        limbs(
          [
            [
              [470, 236, 104],
              [404, 226, 128],
              [340, 246, 104],
            ],
            [
              [340, 252, 84],
              [290, 276, 60],
              [252, 298, 32],
            ],
            [
              [360, 290, 34],
              [350, 330, 22],
              [340, 366, 13],
            ],
            [
              [390, 294, 32],
              [396, 334, 20],
              [388, 370, 13],
            ],
            [
              [462, 276, 44],
              [476, 324, 22],
              [462, 364, 13],
            ],
            [
              [484, 262, 42],
              [506, 312, 21],
              [500, 350, 13],
            ],
            [
              [512, 210, 9],
              [532, 196, 7],
              [528, 220, 5],
            ],
            [
              [330, 220, 24],
              [318, 184, 6],
            ],
          ],
          hide,
        ) +
        spray(410, 210, 90, 50, "#a4603c", 0.7) +
        limb(
          [
            [262, 300, 13],
            [250, 276, 10],
            [262, 256, 4],
          ],
          CREAM,
        ) +
        limb(
          [
            [288, 306, 12],
            [282, 282, 10],
            [294, 264, 4],
          ],
          CREAM,
        ) +
        oval(248, 302, 11, 14, "#c87860") +
        hunters
          .map(([x, y, turn], k) =>
            placed(
              x,
              y,
              1,
              turn,
              posed({
                at: [0, 0],
                size: 1.06,
                ...RUNNING,
                skin: k % 2 ? "#5a1c10" : "#8c3418",
                pelt: k % 2 ? "#e8b050" : CREAM,
                arms: [
                  [
                    [22, -22],
                    [34, -32],
                  ],
                  [
                    [-8, -18],
                    [-2, -34],
                  ],
                ],
              }),
            ),
          )
          .join(""),
    ) +
    fineLines(
      strokes(
        Array.from({ length: 16 }, (unused, k) => [
          330 + k * 11,
          186 - Math.sin((k / 15) * Math.PI) * 22,
          5,
          -20,
        ]),
        5,
        hide,
      ) +
        dots([[300, 256]], 5, "#f0b040") +
        dots([[299, 256]], 2.4, COAL) +
        hunters
          .map(([x, y]) => {
            const [dx, dy] = [330 - x, 250 - y];
            const far = Math.hypot(dx, dy);
            const [ux, uy] = [dx / far, dy / far];
            const [fromX, fromY] = [x + 32 - ux * 40, y - 34 - uy * 40];
            const [toX, toY] = [x + 32 + ux * 62, y - 34 + uy * 62];
            return (
              stroke(`M${fromX} ${fromY}L${toX} ${toY}`, 5.4, "#4a1c10") +
              placed(
                toX,
                toY,
                1,
                (Math.atan2(uy, ux) * 180) / Math.PI,
                fill("M-6-8 20 0-6 8Z", CREAM),
              )
            );
          })
          .join("") +
        stroke(
          "M516 200C540 210 560 204 584 214M540 300C560 296 580 304 596 300M470 60C500 50 530 66 560 56",
          5,
          "#2a0f0a",
        ) +
        stroke("M200 386H290M330 392H420M440 384H500", 4.4, "#5a2414"),
    )
  );
};

const woollyRhino = () => {
  const coat = "#8a4a2a";
  const spear = (x, y, turn) =>
    placed(
      x,
      y,
      1,
      turn,
      limb(
        [
          [0, 0, 9],
          [0, -118, 9],
        ],
        "#e8b860",
      ) + fill("M-10-6H10L0 18Z", "#d8301c"),
    );
  return (
    spray(300, 200, 330, 210, "#a8bcc4", 0.85) +
    pigment(
      shaded(
        fill("M-10 366C120 350 260 362 400 354S560 352 610 360V420H-10Z", "#e8eef0"),
        spray(300, 408, 330, 30, "#8ca4b0", 0.8),
      ) +
        limbs(
          [
            [
              [190, 270, 62],
              [204, 330, 40],
              [196, 372, 40],
            ],
            [
              [424, 280, 66],
              [446, 330, 42],
              [462, 372, 40],
            ],
          ],
          "#3a1c12",
        ) +
        shaded(
          limbs(
            [
              [
                [480, 236, 130],
                [400, 212, 172],
                [310, 200, 170],
                [236, 196, 178],
              ],
              [
                [236, 216, 150],
                [180, 254, 112],
                [128, 288, 76],
                [86, 304, 58],
              ],
              [
                [266, 280, 66],
                [250, 334, 44],
                [232, 376, 42],
              ],
              [
                [490, 260, 80],
                [510, 330, 44],
                [524, 374, 42],
              ],
              [
                [538, 214, 14],
                [566, 236, 10],
                [562, 276, 7],
              ],
              [
                [212, 168, 30],
                [188, 128, 10],
              ],
              [
                [246, 160, 30],
                [236, 118, 10],
              ],
            ],
            coat,
          ),
          spray(330, 140, 190, 50, "#c88a5c", 0.85) +
            spray(340, 300, 190, 50, "#2a120c", 0.8) +
            spray(130, 270, 60, 40, "#c88a5c", 0.6),
        ) +
        limb(
          [
            [90, 286, 48],
            [56, 226, 34],
            [58, 158, 8],
          ],
          "#1c1210",
        ) +
        limb(
          [
            [90, 286, 38],
            [57, 226, 24],
            [59, 168, 4],
          ],
          "#f4ead0",
        ) +
        limb(
          [
            [154, 236, 40],
            [134, 190, 26],
            [140, 152, 6],
          ],
          "#1c1210",
        ) +
        limb(
          [
            [154, 236, 31],
            [135, 190, 17],
            [140, 160, 3],
          ],
          "#f4ead0",
        ) +
        spear(330, 128, 24) +
        spear(400, 140, 40) +
        spear(460, 178, 58) +
        placed(
          92,
          74,
          1,
          -74,
          posed({
            at: [0, 0],
            size: 1.14,
            skin: "#e88a4c",
            pelt: "#c2301c",
            arms: [
              [
                [18, -44],
                [32, -58],
              ],
              [
                [-14, -40],
                [-24, -58],
              ],
            ],
            legs: [
              [
                [16, 16],
                [30, 32],
              ],
              [
                [-12, 18],
                [-12, 42],
              ],
            ],
          }),
        ),
    ) +
    fineLines(
      strokes(tufts(5, 90, 200, 226, 320, 80, 3, 24), 4, "#2a120c") +
        strokes(tufts(15, 60, 200, 120, 300, 90, 5, 18), 3.4, "#d89a68") +
        strokes(tufts(25, 26, 210, 200, 50, 90, 0, 26), 4, "#2a120c") +
        dots([[186, 262]], 8, "#f8e8c0") +
        dots([[184, 263]], 4, COAL) +
        stroke("M70 316 98 318", 4, COAL) +
        stroke("M330 134 326 164M404 146 396 176", 6, "#d8301c") +
        dots(tufts(33, 60, 6, 6, 588, 340, 0, 0), 4.6, "#fffaf4") +
        stroke("M20 344C40 330 54 336 66 346M560 330C576 320 590 326 598 334", 5, "#fffaf4"),
    )
  );
};

export const TECHS = {
  Organizing: { seed: 157, draw: fourWays },
  "Group Hunting": { seed: 158, draw: drivenBoar },
  "Big Game Hunting": { seed: 159, draw: woollyRhino },
};
