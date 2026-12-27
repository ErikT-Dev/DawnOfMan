import { rope, scallop } from "../crafts.mjs";
import { tufts } from "../fur.mjs";
import { dots, fill, fineLines, hand, oval, pigment, shaded, spray, stroke } from "../paint.mjs";
import { BONE, CLAY, COAL, CREAM, EARTH, HIDE, OCHRE, RED_OCHRE, STRAW } from "../palette.mjs";
import { patch } from "../patches.mjs";
import { around, limb, limbs, placed } from "../shapes.mjs";

const scarredBack = () => {
  const both = (points) => [...points, ...points.map(([x, y]) => [600 - x, y])];
  const chevrons = [0, 1, 2, 3].flatMap((row) =>
    Array.from({ length: 6 }, (unused, k) => [286 - k * 19, 190 + row * 30 - k * 9]),
  );
  const curl = Array.from({ length: 13 }, (unused, k) => [
    222 + Math.cos(k * 0.62) * (8 + k * 2.7),
    150 + Math.sin(k * 0.62) * (6 + k * 1.9),
  ]);
  const low = [0, 1, 2].flatMap((row) =>
    Array.from({ length: 4 }, (unused, k) => [282 - k * 20, 322 + row * 20 + k * 4]),
  );
  const scars = [
    ...both(chevrons),
    ...both(curl),
    ...both(low),
    ...Array.from({ length: 11 }, (unused, k) => [300, 132 + k * 24]),
  ];
  return (
    spray(300, 210, 320, 210, "#c98a4e", 0.8) +
    hand(46, 60, 0.54, -10, "#c2562f") +
    hand(554, 60, 0.54, 10, "#c2562f") +
    pigment(
      limb(
        [
          [186, 150, 74],
          [120, 254, 58],
          [104, 408, 48],
        ],
        "#8c3418",
      ) +
        limb(
          [
            [414, 150, 74],
            [480, 254, 58],
            [496, 408, 48],
          ],
          "#8c3418",
        ) +
        shaded(
          fill(
            "M258 90H342C350 112 420 112 446 142 452 200 424 260 414 300 412 340 424 370 428 408H172C176 370 188 340 186 300 176 260 148 200 154 142 180 112 250 112 258 90Z",
            "#b8502a",
          ),
          spray(230, 190, 90, 130, "#e88a50", 0.8) +
            spray(370, 190, 90, 130, "#e88a50", 0.8) +
            spray(300, 240, 22, 190, "#5a1a0c", 0.8),
        ) +
        fill("M250 74C234 20 266 0 300 0S366 20 350 74C330 96 270 96 250 74Z", COAL) +
        oval(300, 8, 30, 22, "#2a1a14") +
        limb(
          [
            [522, 398, 5],
            [540, 330, 9],
            [556, 250, 12],
          ],
          CREAM,
        ) +
        fill("M24 336H112C110 372 92 390 68 390S26 372 24 336Z", "#2a1610") +
        oval(68, 336, 44, 11, "#a8a098"),
    ) +
    fineLines(
      dots(
        scars.map(([x, y]) => [x + 1.5, y + 2.5]),
        7.4,
        "#5a1a0c",
      ) +
        dots(scars, 5.8, "#f8dcb4") +
        stroke("M92 262 142 278M90 278 138 294M508 262 458 278M510 278 462 294", 5, CREAM) +
        dots([[554, 256]], 3.4, COAL) +
        dots(
          tufts(4, 12, 34, 330, 68, 8, 0, 0).map(([x, y]) => [x, y]),
          2.6,
          "#efe3c8",
        ),
    )
  );
};

const clawPendant = () => {
  const claw =
    "M262 150C330 128 382 164 384 226 384 296 326 356 230 382 282 330 294 290 282 250 276 222 254 194 262 150Z";
  const cord = [
    rope(
      [
        [120, -10],
        [190, 70],
        [292, 146],
      ],
      15,
      "#e8b040",
      "#5a1f10",
      2,
    ),
    rope(
      [
        [500, -10],
        [420, 66],
        [330, 146],
      ],
      15,
      "#e8b040",
      "#5a1f10",
      2,
    ),
  ];
  return (
    spray(310, 240, 270, 210, "#f8e0a8", 0.9) +
    pigment(
      cord.map(({ paint }) => paint).join("") +
        shaded(
          fill(claw, COAL, `stroke="${COAL}" stroke-width="8"`),
          spray(350, 200, 34, 90, "#b8a48c", 0.95),
        ) +
        fill("M250 128H380L386 184C340 170 296 170 250 186Z", "#8c2a17") +
        oval(314, 122, 26, 22, "#8c2a17") +
        oval(314, 120, 10, 9, "#e8b040") +
        limbs(
          [
            [
              [256, 184, 6],
              [226, 214, 6],
            ],
            [
              [384, 180, 6],
              [410, 212, 6],
            ],
          ],
          "#5a1f10",
        ) +
        limb(
          [
            [226, 212, 9],
            [216, 240, 20],
            [208, 266, 5],
          ],
          CREAM,
        ) +
        limb(
          [
            [410, 210, 9],
            [420, 238, 20],
            [426, 266, 5],
          ],
          CREAM,
        ) +
        fill("M56 280C84 246 144 246 172 280 144 312 84 312 56 280Z", CREAM) +
        oval(114, 280, 23, 23, "#8c2a17") +
        oval(114, 280, 10, 10, COAL),
    ) +
    fineLines(
      cord.map(({ lines }) => lines).join("") +
        stroke("M254 146 382 142M254 162 384 158", 4.4, "#e8b040") +
        stroke("M350 190C364 230 350 280 316 316", 4, "#d8c8b0") +
        stroke("M56 280C84 246 144 246 172 280 144 312 84 312 56 280Z", 6, COAL) +
        stroke("M74 248 62 230M100 238 96 216M128 238 132 216M154 248 166 230", 5, "#8c2a17") +
        dots(around(16, 316, 246, 142, 146, 0.2), 6.5, CREAM) +
        dots(around(22, 316, 246, 178, 178, 0), 5, "#f0c050") +
        dots(
          [
            [520, 120],
            [548, 180],
            [540, 260],
            [556, 330],
            [70, 130],
            [46, 190],
            [90, 200],
            [60, 360],
          ],
          5,
          CREAM,
        ),
    )
  );
};

const necklace = () => {
  const loop = around(23, 300, 176, 222, 146, Math.PI * 1.62, Math.PI * 3.42);
  const piece = ([x, y], k) => {
    const turn = (Math.atan2(y - 178, x - 300) * 180) / Math.PI - 90;
    if (k % 4 === 0)
      return placed(
        x,
        y,
        1.45,
        turn,
        fill("M-9-11C-3-15 4-15 9-11 11 14 5 34-5 52-8 34-12 14-9-11Z", "#fbf4e2"),
      );
    if (k % 4 === 2) return placed(x, y, 1.4, turn, scallopFor.paint);
    return oval(x, y, 21, 21, k % 8 === 1 || k % 8 === 7 ? RED_OCHRE : OCHRE);
  };
  const scallopFor = scallop(0, 10, 0.27, 180, CLAY);
  const big = scallop(300, 326, 0.72, 180, "#c2562f", "#fbe8c8");
  return (
    pigment(
      patch(
        "M40 34C90 14 140 40 200 14 260 24 330 4 390 18 450 6 520 34 566 20 590 60 566 110 588 170 570 230 594 290 570 350 590 390 540 402 480 386 430 402 360 392 290 404 220 390 160 404 90 388 40 402 12 370 34 310 10 250 30 190 14 130 34 80 40 34Z",
        EARTH,
        spray(300, 170, 220, 150, HIDE, 0.9) + spray(300, 404, 330, 60, COAL, 0.7),
      ) +
        stroke(`M${loop.map(([x, y]) => `${x.toFixed(0)} ${y.toFixed(0)}`).join("L")}`, 8, STRAW) +
        stroke("M382 42C420 10 440 26 470 8M218 42C190 14 160 30 134 10", 8, STRAW) +
        loop
          .map((at, k) => (Math.hypot(at[0] - 300, at[1] - 330) < 66 ? "" : piece(at, k)))
          .join("") +
        big.paint +
        placed(
          -226,
          190,
          1,
          0,
          limb(
            [
              [300, 100, 9],
              [300, 168, 12],
              [300, 200, 8],
            ],
            CLAY,
          ) +
            fill("M291 196H309L300 222Z", CREAM) +
            stroke("M250 142C262 112 338 112 350 142", 8, CLAY) +
            oval(300, 98, 17, 9, BONE),
        ) +
        [
          [500, 350, RED_OCHRE],
          [536, 368, "#17100c"],
          [566, 344, OCHRE],
          [468, 376, OCHRE],
        ]
          .map(([x, y, colour]) => oval(x, y, 14, 14, colour))
          .join(""),
    ) +
    fineLines(
      big.lines +
        dots(
          loop.filter((unused, k) => k % 2 === 1),
          4.4,
          COAL,
        ) +
        dots(
          [
            [500, 350],
            [566, 344],
            [468, 376],
          ],
          4.4,
          COAL,
        ) +
        dots([[536, 368]], 4.4, CREAM) +
        hand(300, 172, 0.9, 0, OCHRE) +
        stroke("M24 332H124", 3, CREAM) +
        dots(
          loop.filter((unused, k) => k % 4 === 0),
          3,
          COAL,
        ),
    )
  );
};

export const TECHS = {
  "Body Modification": { seed: 112, draw: scarredBack },
  Talisman: { seed: 113, draw: clawPendant },
  Jewelry: { seed: 114, draw: necklace },
};
