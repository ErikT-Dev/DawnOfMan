import { hide } from "../camp_parts.mjs";
import { person } from "../figures.mjs";
import { tufts } from "../fur.mjs";
import {
  dots,
  fill,
  fineLines,
  hand,
  oval,
  pigment,
  shaded,
  spray,
  stroke,
  strokes,
} from "../paint.mjs";
import { BLOOD, BRIGHT, CLAY, COAL, CREAM, HIDE, RED_OCHRE, RUST } from "../palette.mjs";
import { farHerd, mirrored } from "../patches.mjs";
import { around, limb, limbs, placed } from "../shapes.mjs";
import { RUNNING, posed } from "../small_parts.mjs";

const fourWays = () => {
  const leader = person({
    size: 1.05,
    skin: "#7a2614",
    light: "#d8784a",
    pelt: "#d8a04c",
    hair: "bun",
    isFront: true,
    hip: [300, 252],
    chest: [300, 168],
    head: [300, 100],
    arms: [
      [
        [232, 162],
        [182, 116],
      ],
      [
        [368, 162],
        [418, 116],
      ],
    ],
    legs: [
      [
        [282, 306],
        [278, 352],
        [258, 362],
      ],
      [
        [318, 306],
        [322, 352],
        [342, 362],
      ],
    ],
  });
  const walker = (x, y, look, pelt, load) =>
    posed({
      at: [x, y],
      size: 1.12,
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
    }) +
    (load === "spear"
      ? limb(
          [
            [x + look * 27, y - 74, 6],
            [x + look * 27, y + 40, 6],
          ],
          HIDE,
        )
      : shaded(
          oval(x - look * 20, y - 34, 15, 20, BRIGHT),
          spray(x - look * 20, y - 14, 18, 14, HIDE, 0.8),
        ));
  const groups = [
    [-1, 84, "spear", CREAM],
    [1, 84, "bundle", RED_OCHRE],
    [-1, 326, "bundle", RED_OCHRE],
    [1, 326, "spear", CREAM],
  ];
  const paths = [
    ...mirrored([
      [262, 300, 34],
      [200, 176, 44],
      [120, 132, 48],
      [-20, 120, 62],
    ]),
    ...mirrored([
      [262, 340, 34],
      [190, 366, 42],
      [100, 374, 48],
      [-20, 378, 60],
    ]),
  ];
  return (
    spray(300, 200, 240, 200, "#d8a878", 0.7) +
    hand(300, 34, 0.5, 0, BLOOD) +
    farHerd([
      ["stag", 60, 226, 0.24, -1],
      ["stag", 548, 226, 0.24],
    ]) +
    pigment(
      `<g opacity=".85">${limbs(paths, CLAY)}</g>` +
        shaded(oval(300, 354, 112, 34, BLOOD), spray(300, 336, 90, 20, RUST, 0.8)) +
        groups
          .map(([look, y, load, pelt]) =>
            [128, 194, 260].map((away) => walker(300 + look * away, y, look, pelt, load)).join(""),
          )
          .join("") +
        leader.paint,
    ) +
    fineLines(leader.lines + dots(around(16, 300, 356, 92, 22), 5, CREAM))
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
      ) + fill("M-10-6H10L0 18Z", "#a4341a"),
    );
  return (
    spray(300, 200, 330, 210, "#b08c68", 0.85) +
    pigment(
      shaded(
        fill("M-10 366C120 350 260 362 400 354S560 352 610 360V420H-10Z", "#efe3c8"),
        spray(300, 408, 330, 30, "#b8743e", 0.8),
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
            [90, 286, 46],
            [57, 226, 31],
            [59, 168, 4],
          ],
          "#f4ead0",
        ) +
        limb(
          [
            [154, 236, 38],
            [135, 190, 23],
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
            skin: "#d8a04c",
            pelt: "#a4341a",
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
        stroke("M330 134 326 164M404 146 396 176", 6, "#a4341a") +
        dots(tufts(33, 60, 6, 6, 588, 340, 0, 0), 4.6, "#f6ead0") +
        stroke("M20 344C40 330 54 336 66 346M560 330C576 320 590 326 598 334", 5, "#f6ead0"),
    )
  );
};

export const TECHS = {
  Organizing: { seed: 157, draw: fourWays },
  "Group Hunting": { seed: 158, draw: drivenBoar },
  "Big Game Hunting": { seed: 159, draw: woollyRhino },
};
