import { flame } from "../fire_and_stones.mjs";
import { stroke, fill, spray, oval, pigment, COAL, fineLines } from "../paint.mjs";
import { placed } from "../shapes.mjs";
import { rimmed, rimmedLimbs, inked, posed, STANDING } from "../small_parts.mjs";
import { bar, box, puffs } from "../workshop_parts.mjs";
import { townsman } from "../trade_parts.mjs";

const stakeWall = () => {
  const stake = (x, top, colour) =>
    inked(
      `M${x - 23} 392V${top + 44}L${x} ${top}L${x + 23} ${top + 44}V392Z`,
      colour,
      spray(x - 10, top + 120, 12, 120, "#f0b878", 0.6),
      9,
    );
  const guard = townsman(410, 236, 0.72, -1, { robe: "#c8301c", skin: "#7a3a20", hair: "short" });
  const browns = ["#8a4a24", "#a85e30", "#74391c"];
  return (
    spray(300, 220, 330, 200, "#fff4dc", 0.7) +
    pigment(
      bar(336, 230, 336, 36, 13, "#74391c") + bar(484, 230, 484, 36, 13, "#74391c") + guard.paint,
    ) +
    fineLines(guard.lines) +
    pigment(
      inked("M312 52 410 6 508 52Z", "#d8a04c", "", 10) +
        [24, 72, 120, 168, 216, 264]
          .map((x, k) => stake(x, 128 + ((k * 7) % 3) * 12, browns[k % 3]))
          .join("") +
        [552, 598].map((x, k) => stake(x, 136 + k * 14, browns[k])).join("") +
        box(
          300,
          194,
          220,
          200,
          "#a85e30",
          stroke("M354 194V394M410 194V394M466 194V394", 7, "#4a2210"),
          12,
        ) +
        bar(306, 380, 514, 210, 17, "#d8a04c") +
        bar(298, 232, 522, 232, 17, "#d8a04c") +
        bar(298, 360, 522, 360, 17, "#d8a04c") +
        bar(-10, 236, 286, 236, 14, "#d8a04c") +
        bar(-10, 332, 286, 332, 14, "#d8a04c") +
        bar(530, 236, 612, 236, 14, "#d8a04c") +
        bar(530, 332, 612, 332, 14, "#d8a04c") +
        fill("M-10 388H612V420H-10Z", "#6a5040") +
        inked("M112 152 168 158 178 196 156 190 150 222 134 196 116 206Z", "#c8301c", "", 7),
    ) +
    fineLines(
      stroke(
        [24, 72, 120, 168, 216, 264, 552]
          .map(
            (x) =>
              `M${x - 14} 228 ${x + 14} 244M${x + 14} 228 ${x - 14} 244M${x - 14} 324 ${x + 14} 340M${x + 14} 324 ${x - 14} 340`,
          )
          .join(""),
        4,
        "#4a2210",
      ),
    )
  );
};

const roundVillage = () => {
  const home = (x, y, size, roof) =>
    placed(
      x,
      y,
      size,
      0,
      inked("M-48-6V40Q0 54 48 40V-6Z", "#fbf0d8", spray(-20, 14, 24, 24, "#ffffff", 0.8), 10) +
        fill("M-14 46V8Q0-6 14 8V46Z", COAL) +
        inked(
          "M-68 0C-40-30-14-60 0-82 14-60 40-30 68 0 40 16-40 16-68 0Z",
          roof,
          spray(-20, -30, 26, 24, "#fff0b0", 0.8),
          10,
        ) +
        stroke("M0-78-34 0M0-78V6M0-78 34 0", 5, "#6a3410"),
    );
  const homes = [
    [300, 92, 0.78],
    [168, 112, 0.84],
    [432, 112, 0.84],
    [72, 190, 0.96],
    [528, 190, 0.96],
    [104, 306, 1.12],
    [496, 306, 1.12],
  ];
  const walker = (x, y, look, pelt) =>
    posed({
      at: [x, y],
      size: 0.72,
      look,
      ...STANDING,
      arms: [
        [
          [14, -18],
          [22, -6],
        ],
      ],
      skin: "#5a2614",
      pelt,
    });
  return (
    spray(300, 220, 330, 220, "#8a5a30", 0.7) +
    pigment(
      oval(300, 244, 270, 150, "#d8a058", `stroke="${COAL}" stroke-width="9"`) +
        spray(300, 240, 200, 110, "#fbe0a0", 0.8) +
        fill("M236 420 262 340H338L364 420Z", "#d8a058") +
        [
          [300, 60],
          [432, 76],
        ]
          .map(
            ([x, y], k) =>
              puffs(
                [
                  [x + 6, y - 40, 10],
                  [x + 16, y - 58, 13],
                ],
                "#b8b0a8",
                "#3a302a",
                3,
              ) + "",
          )
          .join("") +
        homes
          .map(([x, y, size], k) => home(x, y, size, ["#e0a03c", "#c87830", "#d89038"][k % 3]))
          .join("") +
        oval(300, 262, 52, 30, COAL) +
        oval(300, 258, 45, 25, "#c8c0b4") +
        oval(300, 258, 28, 14, "#1c6a88") +
        bar(262, 256, 262, 206, 8, "#7a4420") +
        bar(338, 256, 338, 206, 8, "#7a4420") +
        bar(254, 206, 346, 206, 9, "#7a4420") +
        walker(216, 236, 1, "#c8301c") +
        walker(384, 236, -1, "#2c7a80") +
        walker(230, 318, 1, "#2c7a80") +
        walker(372, 318, -1, "#c8301c") +
        bar(254, 412, 254, 352, 13, "#8a5028") +
        bar(346, 412, 346, 352, 13, "#8a5028"),
    ) +
    fineLines(
      stroke("M300 208V252", 4, "#2a120a") + stroke("M286 256Q300 248 314 256", 4, "#c8f0f8"),
    )
  );
};

const leanTo = () => {
  const dog = [
    [
      [-36, 6, 34],
      [0, 0, 40],
      [30, 6, 34],
    ],
    [
      [34, 4, 30],
      [58, 14, 22],
      [72, 20, 14],
    ],
    [
      [-46, 12, 11],
      [-60, 26, 11],
      [-30, 32, 9],
    ],
  ];
  return (
    spray(330, 200, 300, 200, "#fbdca8", 0.7) +
    pigment(
      fill("M-10 366C140 354 460 354 612 366V420H-10Z", "#5a2c16") +
        fill("M44 370 226 92 262 370Z", "#2a100a") +
        inked(
          "M10 374C60 280 140 150 216 76L250 88C190 190 130 290 92 382Z",
          "#e8c48c",
          spray(130, 210, 60, 100, "#fffaf0", 0.8),
          11,
        ) +
        bar(232, 74, 262, 380, 14, "#8a4a20") +
        bar(206, 62, 256, 110, 12, "#8a4a20") +
        bar(410, 40, 322, 382, 15, "#8a4a20") +
        bar(404, 40, 412, 330, 13, "#74391c") +
        bar(396, 40, 506, 382, 15, "#8a4a20") +
        stroke("M404 54V128", 7, "#f0dcb0") +
        placed(
          404,
          200,
          0.98,
          0,
          rimmedLimbs(
            [
              [
                [-10, -30, 20],
                [-16, -70, 12],
                [0, -88, 9],
              ],
              [
                [12, -30, 20],
                [18, -70, 12],
                [2, -88, 9],
              ],
              [
                [-10, 50, 18],
                [-30, 84, 10],
                [-24, 110, 8],
              ],
              [
                [10, 50, 18],
                [28, 84, 10],
                [34, 108, 8],
              ],
              [
                [0, -34, 46],
                [0, 10, 56],
                [0, 50, 44],
              ],
              [
                [0, 54, 30],
                [4, 90, 28],
                [6, 124, 18],
              ],
            ],
            "#b85e28",
            COAL,
            9,
          ) +
            rimmed(
              [
                [-6, 92, 9],
                [-34, 112, 8],
                [-30, 144, 5],
              ],
              "#f4e6c4",
              COAL,
              6,
            ) +
            rimmed(
              [
                [14, 92, 9],
                [44, 112, 8],
                [42, 144, 5],
              ],
              "#f4e6c4",
              COAL,
              6,
            ) +
            oval(2, 104, 4, 4, COAL) +
            spray(-8, 0, 20, 50, "#f8c888", 0.8),
        ) +
        [552, 572, 592]
          .map(
            (x, k) =>
              bar(x - 6, 382, x - 20 + k * 12, 70, 9, "#d8a058", 7) +
              inked(
                `M${x - 20 + k * 12} 28 ${x - 6 + k * 12} 76H${x - 34 + k * 12}Z`,
                "#4a505c",
                "",
                7,
              ),
          )
          .join("") +
        bar(262, 388, 340, 372, 14, "#4a2210") +
        bar(262, 372, 340, 388, 14, "#4a2210") +
        flame(302, 380, 0.86, "#d8301c", "#f8a02c", "#fff0b0") +
        placed(
          156,
          356,
          1.05,
          0,
          rimmedLimbs(dog, "#d08a40", COAL, 8) +
            inked("M36-8C24 0 26 18 38 24 46 14 46 0 36-8Z", "#7a4018", "", 5) +
            oval(76, 18, 6, 5, COAL),
        ),
    ) +
    fineLines(
      stroke("M52 330 96 344M88 266 134 286M130 200 174 222M176 134 212 154", 5, "#a86a34") +
        stroke("M210 372 216 366M212 350H224L212 338H224M232 326H246L232 312H246", 5, "#fbf0d8"),
    )
  );
};

export const TECHS = {
  Palisade: { seed: 374, draw: stakeWall },
  Village: { seed: 375, draw: roundVillage },
  "Hunting Camp": { seed: 376, draw: leanTo },
};
