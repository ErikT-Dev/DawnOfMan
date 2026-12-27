import { face, painted, lined, turned } from "../figures.mjs";
import { flame } from "../fire_and_stones.mjs";
import { stroke, fill, spray, oval, dots, pigment, COAL, CREAM, fineLines } from "../paint.mjs";
import { limb, placed } from "../shapes.mjs";
import { rimmed, rimmedLimbs, inked } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";
import { bar } from "../workshop_parts.mjs";

const GOLD = "#f0b838";

const litterRun = () => {
  const runner = (x, robe) =>
    inPose("running", {
      at: [x, 228],
      size: 0.98,
      skin: "#e8a860",
      light: "#fff0c8",
      shade: "#8a4a20",
      hair: "short",
      pelt: robe,
      mark: "#8a2a14",
      arms:
        x < 300
          ? [
              [
                [36, -20],
                [84, 6],
              ],
              [
                [30, -14],
                [78, 14],
              ],
            ]
          : [
              [
                [-6, -24],
                [-50, 4],
              ],
              [
                [4, -14],
                [-46, 14],
              ],
            ],
    });
  const team = [runner(92, "#fbf2dc"), runner(462, "#2c8a90")];
  const wounded = turned(
    face({ at: [0, 0], size: 0.9, skin: "#c87840", light: "#f8c890", hair: "short" }),
    246,
    192,
    1,
    -78,
  );
  return (
    spray(300, 220, 330, 170, "#f0a060", 0.5) +
    pigment(
      fill("M-10 350C140 340 460 340 612 350V420H-10Z", "#4a1a10") +
        painted(team) +
        bar(130, 226, 456, 226, 12, "#8a5028") +
        limb(
          [
            [246, 196, 40],
            [300, 198, 50],
            [350, 200, 44],
            [396, 202, 34],
          ],
          COAL,
        ) +
        limb(
          [
            [250, 196, 32],
            [300, 198, 42],
            [350, 200, 36],
            [392, 202, 26],
          ],
          "#c87840",
        ) +
        inked(
          "M290 172C330 164 370 176 410 188V220H286Z",
          "#fbf2dc",
          stroke("M306 168V222M330 168V222", 9, "#d8301c"),
          8,
        ) +
        wounded.paint +
        rimmed(
          [
            [276, 206, 15],
            [282, 240, 14],
            [290, 266, 12],
          ],
          "#c87840",
          COAL,
          7,
        ) +
        inked("M176 214H430L410 246H196Z", "#e8c890", "", 9) +
        bar(120, 238, 466, 238, 12, "#e0a050") +
        placed(
          540,
          368,
          0.62,
          -14,
          oval(0, 0, 66, 44, COAL) +
            oval(0, 0, 57, 36, "#2c8a90") +
            stroke("M-44 0H44M0-26V26", 13, "#fbf2dc") +
            oval(0, 0, 15, 11, GOLD),
        ),
    ) +
    fineLines(
      lined(team) +
        wounded.lines +
        stroke("M20 130H-10M40 170H4M30 210H0M250 330H220M300 344H262", 7, "#fbe0b0") +
        stroke("M238 172Q250 162 264 164", 8, "#fbf2dc") +
        dots([[256, 168]], 5, "#d8301c"),
    )
  );
};

const doorwayFamily = () => {
  const seated = (x, y, size, robe, skin, hair, hairColour = COAL) => {
    const head = face({
      at: [0, -118],
      size: 1.02,
      isFront: true,
      skin,
      light: "#f0a868",
      hair,
      hairColour,
    });
    return {
      paint: placed(
        x,
        y,
        size,
        0,
        inked(
          "M-32-86C-62-70-70-30-92 6 60 18-60 18 92 6 70-30 62-70 32-86 10-94-10-94-32-86Z",
          robe,
          spray(-10, -50, 40, 40, "#ffffff", 0.35),
          9,
        ) +
          rimmedLimbs(
            [
              [
                [-50, -50, 18],
                [-44, -18, 17],
                [-10, -10, 14],
              ],
              [
                [50, -50, 18],
                [44, -18, 17],
                [10, -10, 14],
              ],
            ],
            robe,
          ) +
          oval(0, -8, 17, 11, COAL) +
          oval(0, -8, 12, 7, skin) +
          head.paint,
      ),
      lines: placed(x, y, size, 0, head.lines + stroke("M-26-80Q0-60 26-80", 6, CREAM)),
    };
  };
  const family = [
    seated(302, 256, 1, "#5a4a7a", "#8a4a28", "bun", "#e8e4dc"),
    seated(198, 342, 1.02, "#c8381c", "#8a4020", "short"),
    seated(404, 342, 1.02, "#2c8a90", "#9a5028", "long"),
    seated(302, 382, 0.74, "#f0b838", "#a85c30", "short"),
  ];
  return (
    spray(300, 200, 330, 230, "#5a3018", 0.6) +
    pigment(
      fill("M-10 366H612V420H-10Z", "#6a3a1c") +
        inked("M54 112H546V396H54Z", "#fbecc8", spray(90, 180, 60, 120, "#ffffff", 0.7), 12) +
        inked(
          "M14 118 104 26H496L586 118Z",
          "#a8481c",
          spray(260, 60, 200, 30, "#f0a060", 0.7),
          12,
        ) +
        stroke(
          "M120 40 84 110M200 40 180 110M300 40V110M400 40 420 110M480 40 516 110",
          7,
          "#5a1c0c",
        ) +
        inked("M102 396V150H498V396Z", "#2a120a", spray(300, 240, 180, 120, "#f08a30", 0.95), 11) +
        painted(family) +
        placed(
          48,
          372,
          0.6,
          0,
          rimmedLimbs(
            [
              [
                [-50, -8, 60],
                [0, -8, 68],
                [42, -10, 56],
              ],
              [
                [-50, 10, 24],
                [-50, 44, 17],
              ],
              [
                [38, 10, 24],
                [38, 44, 17],
              ],
              [
                [54, -12, 42],
                [82, -2, 28],
              ],
            ],
            "#f0908c",
            COAL,
            11,
          ),
        ) +
        placed(
          548,
          366,
          0.8,
          0,
          stroke("M-46 22Q0 48 46 22", 10, COAL) +
            inked("M-46-14H46L34 26H-34Z", "#d89a48", "", 8) +
            inked("M-40-14C-30-34 24-36 40-14Z", "#fbf2dc", "", 7) +
            oval(-24, -22, 12, 11, "#a85c30"),
        ),
    ) +
    fineLines(
      lined(family) +
        oval(100, 368, 3, 3, COAL) +
        stroke("M66 150H92M66 200H92M66 250H92M508 150H534M508 200H534M508 250H534", 6, "#c8501c"),
    )
  );
};

const kitchenSet = () =>
  spray(300, 200, 330, 220, "#fff4dc", 0.7) +
  pigment(
    placed(
      166,
      210,
      1.04,
      0,
      bar(-70, 60, -104, 176, 17, "#4a505c") +
        bar(70, 60, 104, 176, 17, "#4a505c") +
        bar(0, 70, 0, 168, 17, "#4a505c") +
        inked(
          "M-86-40C-116 0-110 70-60 92H60C110 70 116 0 86-40Z",
          "#b8482c",
          spray(-40, 10, 40, 50, "#ffc090", 0.9),
          11,
        ) +
        stroke("M-98 20Q-50 38 0 38T98 20", 9, "#fbe4b0") +
        oval(0, -42, 94, 24, COAL) +
        oval(0, -42, 80, 15, "#e8a83c") +
        bar(-108, 66, 108, 66, 16, "#4a505c") +
        flame(0, 178, 0.56, "#d8301c", "#f8a02c", "#fff0b0"),
    ) +
      bar(500, 26, 382, 132, 17, "#a8602c") +
      inked(
        "M396 104C424 134 414 172 380 180 344 186 316 160 322 128 346 140 376 130 396 104Z",
        "#d88a40",
        spray(356, 150, 26, 16, "#ffe8b8", 0.9),
        10,
      ) +
      oval(486, 194, 78, 62, COAL) +
      oval(486, 194, 68, 52, "#c8602c") +
      spray(460, 174, 40, 30, "#ffd0a0", 0.8) +
      bar(556, 160, 592, 134, 15, "#c8602c") +
      dots(
        [
          [446, 194],
          [474, 166],
          [474, 194],
          [474, 222],
          [502, 166],
          [502, 194],
          [502, 222],
          [530, 194],
          [448, 170],
          [448, 218],
          [526, 172],
          [526, 216],
        ],
        7,
        COAL,
      ) +
      oval(426, 336, 130, 42, COAL) +
      oval(426, 330, 120, 33, "#3a3a44") +
      spray(390, 320, 60, 16, "#a8b0c0", 0.7) +
      bar(550, 330, 604, 322, 17, "#3a3a44") +
      [
        [380, 330],
        [436, 322],
        [480, 338],
      ]
        .map(([x, y]) => oval(x, y, 25, 10, COAL) + oval(x, y - 2, 20, 7, "#f0c878"))
        .join("") +
      [
        [40, 40],
        [92, 60],
      ]
        .map(([x, y]) =>
          inked(
            `M${x} ${y - 30}C${x + 4} ${y - 14} ${x + 26} ${y - 10} ${x + 24} ${y + 10} ${x + 20} ${y + 30} ${x - 20} ${y + 30} ${x - 24} ${y + 10} ${x - 26} ${y - 10} ${x - 4} ${y - 14} ${x} ${y - 30}Z`,
            "#a83a6a",
            spray(x - 8, y, 10, 14, "#ffc8e0", 0.9),
            7,
          ),
        )
        .join(""),
  ) +
  fineLines(
    stroke(
      "M130 130Q116 112 130 94T130 58M180 126Q166 108 180 90T180 54M226 130Q212 112 226 94T226 62",
      6,
      "#6a5a50",
    ),
  );

export const TECHS = {
  Stretcher: { seed: 377, draw: litterRun },
  Household: { seed: 378, draw: doorwayFamily },
  "Cooking Items": { seed: 379, draw: kitchenSet },
};
