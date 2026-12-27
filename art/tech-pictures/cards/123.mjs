import { H, stroke, fill, spray, oval, dots, pigment, COAL, fineLines } from "../paint.mjs";
import { placed } from "../shapes.mjs";
import { rimmed, rimmedLimbs, inked } from "../small_parts.mjs";
import { bar } from "../workshop_parts.mjs";
import { townsman, scales } from "../trade_parts.mjs";

const hideBars = () => {
  const bar3 = (x, y, turn) =>
    placed(
      x,
      y,
      1,
      turn,
      inked(
        "M-78-136C-50-116 50-116 78-136L92-108C66-60 66 60 92 108L78 136C50 116-50 116-78 136L-92 108C-66 60-66-60-92-108Z",
        "#d8642c",
        spray(-26, -60, 50, 70, "#ffd8a0", 0.95) + spray(40, 80, 50, 60, "#6a1c0c", 0.6),
        12,
      ),
    );
  const marks = (x, y, turn, d) =>
    placed(
      x,
      y,
      1,
      turn,
      stroke(d, 9, "#5a1a0c") +
        dots(
          [
            [-54, -96],
            [54, -96],
            [-54, 96],
            [54, 96],
          ],
          5,
          "#ffd8a0",
        ),
    );
  return (
    spray(300, 190, 330, 200, "#c87a30", 0.5) +
    pigment(
      bar3(108, 164, -4) +
        bar3(300, 164, 0) +
        bar3(492, 164, 4) +
        scales(300, 398, 0.62, "#f0d070", 12) +
        [
          [96, 366],
          [500, 366],
        ]
          .map(([x, y]) =>
            placed(
              x,
              y,
              1,
              0,
              [-20, 0, 20].map((level) => bar(-64, level, 64, level, 15, "#d8642c", 7)).join("") +
                bar(-30, -28, -30, 28, 9, "#f0dcb0", 6) +
                bar(30, -28, 30, 28, 9, "#f0dcb0", 6),
            ),
          )
          .join(""),
    ) +
    fineLines(
      marks(108, 164, -4, "M0-34V34M-26 0H26") +
        marks(300, 164, 0, "M-28-30 28 30M28-30-28 30") +
        marks(492, 164, 4, "M0-36V36M0-10-28-34M0-10 28-34"),
    )
  );
};

const blackBlades = () => {
  const blade = (x, y, size, turn) =>
    placed(
      x,
      y,
      size,
      turn,
      inked(
        "M-4-132C18-100 28-50 26 10L22 112C10 126-10 126-20 112L-26 10C-28-50-20-100-4-132Z",
        "#141218",
        fill("M-4-132C4-60 4 40-2 124H-24V-60Z", "#3a3a4c") +
          spray(-14, -40, 9, 70, "#c8d8f8", 0.95) +
          spray(14, 50, 12, 60, "#6a78a0", 0.9),
        5,
        "#050406",
      ),
    );
  const paid = [
    [70, 128, 0.84, -8],
    [152, 118, 0.9, -5],
    [236, 112, 0.96, -2],
    [322, 112, 0.96, 1],
    [408, 118, 0.9, 4],
    [492, 128, 0.84, 8],
  ];
  return (
    spray(290, 130, 330, 170, "#a8401c", 0.5) +
    pigment(
      inked(
        "M20 26C200 6 380 6 556 26L572 244C400 262 180 262 8 244Z",
        "#c8502c",
        spray(280, 130, 260, 110, "#f09058", 0.6),
        11,
      ) +
        paid.map((at) => blade(...at)).join("") +
        blade(130, 336, 0.6, 82) +
        blade(300, 344, 0.55, 98) +
        rimmed(
          [
            [640, 400, 86],
            [556, 352, 66],
            [498, 316, 60],
          ],
          "#6a2c16",
          COAL,
          9,
        ) +
        rimmedLimbs(
          [
            [
              [500, 300, 28],
              [470, 250, 23],
              [456, 204, 19],
            ],
            [
              [488, 312, 26],
              [450, 302, 24],
              [462, 320, 20],
            ],
            [
              [488, 330, 26],
              [444, 326, 24],
              [460, 342, 20],
            ],
            [
              [498, 348, 26],
              [456, 350, 23],
              [472, 364, 19],
            ],
          ],
          "#6a2c16",
          COAL,
          8,
        ) +
        oval(504, 322, 32, 30, "#6a2c16") +
        spray(510, 320, 40, 36, "#e08848", 0.7),
    ) +
    fineLines(
      stroke("M24 40C200 20 380 20 552 40M14 232C180 250 400 250 566 232", 6, "#fbe0b0") +
        stroke("M560 330 586 384M576 322 604 374", 6, "#fbe8c0") +
        oval(457, 204, 5, 7, "#f0c0a0"),
    )
  );
};

const shellStrings = () => {
  const strings = [80, 158, 236, 314, 392, 470].map((x, s) =>
    Array.from({ length: [7, 6, 7, 6, 7, 6][s] }, (unused, k) => [
      x + (k % 2) * 4 - 2,
      74 + k * 31,
    ]),
  );
  const cowrie = ([x, y]) =>
    placed(x, y, 1, 0, inked("M0-17C22-15 27 9 8 17H-8C-27 9-22-15 0-17Z", "#fffaf0", "", 6));
  const pig = [
    [
      [-54, -8, 62],
      [0, -8, 70],
      [44, -10, 58],
    ],
    [
      [-56, 10, 26],
      [-56, 44, 17],
    ],
    [
      [42, 10, 26],
      [42, 44, 17],
    ],
    [
      [54, -12, 44],
      [80, -4, 30],
      [92, 0, 24],
    ],
  ];
  const buyer = townsman(60, 418, 0.66, 1, {
    robe: "#2c8a90",
    skin: "#e0a060",
    light: "#ffe0b0",
    hair: "short",
    arms: [
      [
        [34, -140],
        [44, -176],
      ],
      [
        [40, -110],
        [74, -108],
      ],
    ],
  });
  return (
    spray(280, 160, 320, 170, "#2a0a06", 0.7) +
    pigment(
      strings
        .map((shells) =>
          stroke(`M${shells[0][0]} 30V${shells[shells.length - 1][1]}`, 7, "#e8b468"),
        )
        .join("") +
        bar(-10, 34, 610, 34, 24, "#d89a48") +
        strings.flat().map(cowrie).join("") +
        strings
          .map((shells) =>
            rimmed(
              [
                [shells[0][0], 22, 12],
                [shells[0][0], 48, 12],
              ],
              "#f0dcb0",
              COAL,
              6,
            ),
          )
          .join("") +
        buyer.paint +
        stroke("M108 346C180 392 300 390 394 346", 7, "#f0dcb0") +
        placed(
          470,
          350,
          1,
          0,
          rimmedLimbs(
            [
              [
                [-36, 10, 22],
                [-32, 44, 15],
              ],
              [
                [26, 10, 22],
                [24, 44, 15],
              ],
            ],
            "#a84a4c",
          ) +
            rimmedLimbs(pig, "#f0908c", COAL, 9) +
            spray(-6, -30, 60, 20, "#ffe0d8", 0.8) +
            inked("M44-34 60-54 72-28Z", "#a84a4c", "", 6) +
            oval(96, 0, 8, 12, "#a84a4c") +
            stroke("M-84-14Q-104-20-98-34T-112-44", 7, "#f0908c"),
          -1,
        ),
    ) +
    fineLines(
      buyer.lines +
        strings
          .flat()
          .map(([x, y]) =>
            stroke(
              `M${x} ${y - 11}V${y + 11}M${x - 5} ${y - 6}H${x + 5}M${x - 5} ${y + 1}H${x + 5}M${x - 5} ${y + 7}H${x + 5}`,
              3,
              "#6a2a14",
            ),
          )
          .join("") +
        oval(404, 342, 5, 5, COAL),
    )
  );
};

export const TECHS = {
  "Metal Money": { seed: 368, draw: hideBars },
  "Obsidian Money": { seed: 369, draw: blackBlades },
  Currency: { seed: 370, draw: shellStrings },
};
