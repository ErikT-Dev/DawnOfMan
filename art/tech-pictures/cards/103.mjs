import { painted, lined } from "../figures.mjs";
import { stroke, fill, spray, oval, dots, pigment, COAL, fineLines } from "../paint.mjs";
import { placed } from "../shapes.mjs";
import { rimmed, rimmedLimbs, inked, posed, STANDING } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";
import { steed } from "../beasts.mjs";

const loadedCart = () => {
  const donkey = steed(140, 250, 0.82, -1, {
    coat: "#8a7466",
    light: "#d8c8b8",
    shade: "#4a382e",
    long: 34,
  });
  const sack = (x, y, size, turn, colour) =>
    placed(
      x,
      y,
      size,
      turn,
      inked(
        "M-16-56C-40-50-62-10-54 34-20 48 20 48 54 34 62-10 40-50 16-56L24-76H-24Z",
        colour,
        spray(-18, -14, 34, 40, "#fff4d8", 0.8),
        9,
      ) +
        rimmed(
          [
            [-18, -56, 10],
            [18, -56, 10],
          ],
          "#a4281a",
          COAL,
          5,
        ),
    );
  return (
    spray(400, 200, 300, 220, "#5a240c", 0.9) +
    pigment(
      fill("M-10 352C160 340 420 356 612 344V420H-10Z", "#6a3a18") +
        rimmed(
          [
            [60, 240, 13],
            [230, 262, 15],
            [400, 256, 15],
          ],
          "#c87838",
          COAL,
          7,
        ) +
        donkey.paint +
        rimmed(
          [
            [108, 198, 15],
            [108, 232, 15],
            [94, 260, 13],
          ],
          "#c8281a",
          COAL,
          7,
        ) +
        sack(330, 186, 0.92, -8, "#e0b060") +
        sack(506, 186, 0.92, 8, "#e0b060") +
        sack(420, 180, 1, 0, "#f4dca0") +
        sack(374, 96, 0.8, -6, "#f4dca0") +
        sack(464, 96, 0.8, 8, "#e0b060") +
        inked(
          "M258 210H580L566 280H272Z",
          "#a4501c",
          spray(340, 230, 120, 24, "#e8a058", 0.8),
          11,
        ) +
        [270, 342, 414, 486, 566]
          .map((x) =>
            rimmed(
              [
                [x, 206, 13],
                [x, 176, 11],
              ],
              "#a4501c",
              COAL,
              6,
            ),
          )
          .join("") +
        oval(420, 304, 96, 92, COAL) +
        oval(420, 304, 84, 80, "#d89848") +
        stroke("M382 236V372M420 226V382M458 236V372", 7, "#5a2410") +
        rimmed(
          [
            [350, 288, 14],
            [490, 288, 14],
          ],
          "#8c3a14",
          COAL,
          5,
        ) +
        rimmed(
          [
            [350, 322, 14],
            [490, 322, 14],
          ],
          "#8c3a14",
          COAL,
          5,
        ) +
        oval(420, 304, 21, 21, COAL) +
        oval(420, 304, 13, 13, "#f0dcb0"),
    ) +
    fineLines(
      donkey.lines +
        stroke("M264 246H574M306 214V276M378 214V230M462 214V230M536 214V276", 5, "#5a2008") +
        stroke("M20 392H400M200 376H560", 6, "#c88850"),
    )
  );
};

const sledOnSnow = () => {
  const husky = (x, y, size, coat) => ({
    paint: placed(
      x,
      y,
      size,
      0,
      rimmedLimbs(
        [
          [
            [-62, 0, 48],
            [0, 2, 58],
            [46, -8, 54],
          ],
          [
            [46, -18, 46],
            [74, -48, 42],
            [104, -40, 24],
            [120, -34, 16],
          ],
          [
            [64, -66, 16],
            [62, -88, 7],
          ],
          [
            [82, -66, 16],
            [86, -88, 7],
          ],
          [
            [-58, 8, 34],
            [-86, 44, 17],
            [-104, 72, 14],
          ],
          [
            [-40, 12, 26],
            [-24, 46, 16],
            [-36, 78, 14],
          ],
          [
            [44, 8, 26],
            [76, 38, 15],
            [100, 62, 13],
          ],
          [
            [34, 12, 24],
            [24, 50, 14],
            [6, 74, 13],
          ],
          [
            [-78, -8, 22],
            [-104, -36, 24],
            [-82, -62, 13],
          ],
        ],
        coat,
        "#17100c",
        9,
      ) +
        oval(98, -36, 20, 10, "#fbf4e2") +
        rimmed(
          [
            [42, -36, 14],
            [52, 20, 14],
          ],
          "#d0281a",
          COAL,
          6,
        ),
    ),
    lines: placed(
      x,
      y,
      size,
      0,
      oval(84, -54, 6, 5, "#a8e0f0") + oval(85, -54, 3, 3, COAL) + oval(122, -36, 5, 5, COAL),
    ),
  });
  const dogs = [husky(396, 196, 0.72, "#d8d0c8"), husky(486, 276, 0.76, "#8a8078")];
  return (
    pigment(
      fill("M-10-10H612V280H-10Z", "#24405a") +
        fill("M-10 200 90 110 170 180 270 70 380 190 470 120 612 210V300H-10Z", "#5a7a92") +
        fill(
          "M236 108 270 70 312 116 290 112 272 128 256 108ZM66 132 90 110 114 131 92 140ZM440 144 470 120 506 144 476 146Z",
          "#f4f8f8",
        ) +
        fill("M-10 262C120 230 320 226 612 236V420H-10Z", "#f0f0ea"),
    ) +
    pigment(
      rimmed(
        [
          [256, 268, 6],
          [330, 226, 6],
          [430, 210, 6],
        ],
        "#d0281a",
        COAL,
        4,
      ) +
        rimmed(
          [
            [290, 330, 6],
            [400, 312, 6],
            [522, 282, 6],
          ],
          "#d0281a",
          COAL,
          4,
        ) +
        painted(dogs) +
        rimmed(
          [
            [22, 388, 19],
            [200, 390, 21],
            [300, 380, 21],
            [340, 330, 19],
            [306, 296, 17],
            [286, 318, 11],
          ],
          "#b8602a",
          COAL,
          10,
        ) +
        [70, 150, 230]
          .map((x) =>
            rimmed(
              [
                [x, 384, 15],
                [x + 4, 330, 15],
              ],
              "#b8602a",
              COAL,
              7,
            ),
          )
          .join("") +
        inked(
          "M44 322C40 250 60 200 110 190 170 178 236 190 260 226 272 260 270 300 266 322Z",
          "#e0a040",
          spray(110, 230, 70, 50, "#fbe4a8", 0.9),
          11,
        ) +
        rimmed(
          [
            [24, 326, 21],
            [300, 322, 21],
          ],
          "#b8602a",
          COAL,
          9,
        ) +
        rimmed(
          [
            [92, 194, 13],
            [84, 316, 13],
          ],
          "#a4281a",
          COAL,
          6,
        ) +
        rimmed(
          [
            [160, 184, 13],
            [160, 316, 13],
          ],
          "#a4281a",
          COAL,
          6,
        ) +
        rimmed(
          [
            [224, 196, 13],
            [236, 316, 13],
          ],
          "#a4281a",
          COAL,
          6,
        ),
    ) +
    fineLines(
      lined(dogs) +
        dots(
          [
            [40, 40],
            [110, 70],
            [180, 30],
            [350, 50],
            [420, 90],
            [500, 40],
            [560, 90],
            [320, 120],
            [30, 120],
            [570, 160],
          ],
          5,
          "#f4f8f8",
        ) +
        stroke("M360 396H440M470 380H560M396 270H440M20 404H200", 5, "#90a8b8"),
    )
  );
};

const blockOnRollers = () => {
  const log = (x) =>
    oval(x, 344, 38, 38, COAL) + oval(x, 344, 31, 31, "#a4501c") + oval(x, 344, 23, 23, "#f4d490");
  const logs = [296, 374, 452, 530];
  const hauler = (x, skin) =>
    inPose("running", {
      at: [x, 292],
      size: 0.8,
      look: -1,
      skin,
      light: "#c06838",
      pelt: "#f0c040",
      hair: "short",
      chest: [44, -64],
      head: [84, -114],
      arms: [
        [
          [6, -28],
          [-30, -34],
        ],
        [
          [56, -20],
          [14, -14],
        ],
      ],
    });
  const haulers = [hauler(110, "#17100c"), hauler(216, "#5a1f12")];
  return (
    spray(360, 190, 300, 200, "#d8743c", 0.7) +
    pigment(
      fill("M-10 380H612V420H-10Z", "#2a0f08") +
        inked(
          "M270 142 304 110H590V304H270Z",
          "#e0cca4",
          spray(330, 140, 180, 90, "#fffaf0", 0.85),
          13,
        ) +
        fill("M278 142 306 116H584V142Z", "#fffaf0") +
        fill("M548 146H584V298H548Z", "#a88a64") +
        logs.map(log).join("") +
        rimmed(
          [
            [60, 268, 10],
            [150, 264, 10],
            [276, 236, 11],
          ],
          "#f0c040",
          COAL,
          6,
        ) +
        painted(haulers) +
        rimmed(
          [
            [274, 226, 13],
            [430, 230, 13],
            [588, 224, 13],
          ],
          "#a4281a",
          COAL,
          6,
        ) +
        posed({
          ...STANDING,
          at: [420, 74],
          size: 0.98,
          look: -1,
          skin: "#17100c",
          pelt: "#1f8a84",
          arms: [
            [
              [18, -36],
              [32, -52],
            ],
            [
              [-10, -20],
              [2, -8],
            ],
          ],
        }),
    ) +
    fineLines(
      logs
        .map(
          (x) =>
            oval(x, 344, 14, 14, "#c88a48") +
            oval(x, 344, 9, 9, "#f4d490") +
            oval(x, 344, 3, 3, "#7a3a14"),
        )
        .join("") +
        stroke("M320 170 352 176M430 190 466 184M340 268 380 274M480 262 516 256", 6, "#a88a64") +
        lined(haulers),
    )
  );
};

export const TECHS = {
  Cart: { seed: 304, draw: loadedCart },
  Sled: { seed: 305, draw: sledOnSnow },
  "Roller Logs": { seed: 306, draw: blockOnRollers },
};
