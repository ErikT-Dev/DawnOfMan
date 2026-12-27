import { face } from "../figures.mjs";
import { H, stroke, fill, spray, oval, pigment, COAL, fineLines } from "../paint.mjs";
import { placed } from "../shapes.mjs";
import { rimmedLimbs, inked } from "../small_parts.mjs";
import { bar, box } from "../workshop_parts.mjs";
import { townsman } from "../trade_parts.mjs";
import { helmet, fighter, spearAt } from "../realm_parts.mjs";

const halfRing = () => {
  const spots = [
    [70, 268, 1],
    [140, 168, 1],
    [244, 112, 1],
    [356, 112, 1],
    [460, 168, 1],
    [530, 268, 1],
  ];
  const judges = spots.map(([x, y]) =>
    face({
      at: [x, y - 34],
      size: 0.98,
      isFront: true,
      skin: "#c87a48",
      light: "#ffc898",
      hair: "long",
      hairColour: "#fffaf0",
      mark: "#c87a48",
    }),
  );
  const robes = spots.map(([x, y]) =>
    inked(
      `M${x - 50} ${y + 80}C${x - 56} ${y + 24} ${x - 36} ${y} ${x} ${y}S${x + 56} ${y + 24} ${x + 50} ${y + 80}Z`,
      "#5a2470",
      spray(x - 10, y + 30, 26, 30, "#c890e0", 0.5) +
        fill(`M${x - 11} ${y}H${x + 11}V${y + 84}H${x - 11}Z`, "#f0c040"),
      9,
    ),
  );
  const accused = face({
    at: [300, 262],
    size: 0.95,
    isFront: true,
    skin: "#7a3a20",
    light: "#c87a48",
    hair: "short",
  });
  const guard = fighter(410, 398, 0.86, -1, {
    tunic: "#c8301c",
    trim: "#fbe0a0",
    skin: "#a85a30",
    hair: "short",
    cap: helmet("#c8d0d8", "#1c2c50"),
    held: spearAt(40, 0, 40, -210),
    arms: [
      [
        [22, -106],
        [40, -114],
      ],
    ],
  });
  const beard = spots
    .map(([x, y]) =>
      fill(
        `M${x - 22} ${y - 20}Q${x} ${y - 10} ${x + 22} ${y - 20}Q${x + 16} ${y + 22} ${x} ${y + 26}Q${x - 16} ${y + 22} ${x - 22} ${y - 20}Z`,
        "#fffaf0",
      ),
    )
    .join("");
  return (
    spray(300, 220, 320, 200, "#6a3a14", 0.75) +
    pigment(
      oval(300, 380, 210, 80, "#e8c890") +
        robes.map((robe, k) => robe + judges[k].paint).join("") +
        beard +
        rimmedLimbs(
          [
            [
              [288, 344, 24],
              [286, 392, 18],
            ],
            [
              [312, 344, 24],
              [314, 392, 18],
            ],
          ],
          "#7a3a20",
        ) +
        inked("M270 370C264 320 272 292 300 290S336 320 330 370Z", "#fbf0d8", "", 9) +
        accused.paint +
        rimmedLimbs(
          [
            [
              [276, 306, 18],
              [264, 332, 16],
              [294, 342, 14],
            ],
            [
              [324, 306, 18],
              [336, 332, 16],
              [306, 342, 14],
            ],
          ],
          "#7a3a20",
        ) +
        stroke("M290 334V350M300 332V352M310 334V350", 6, "#f0c040") +
        guard.paint,
    ) +
    fineLines(judges.map(({ lines }) => lines).join("") + accused.lines + guard.lines)
  );
};

const pillowTablet = () => {
  const wedge = (x, y, turn) =>
    placed(x, y, 1.15, turn, fill("M-9-12H9L2 0 1 17H-1L-2 0Z", "#5a2410"));
  const rows = [-104, -66, -28, 10].flatMap((y, row) =>
    Array.from({ length: 9 }, (unused, k) => [
      -124 + k * 31,
      y,
      ((k * 7 + row * 5) % 4) * 90 * ((k + row) % 3 === 0 ? 1 : 0),
    ]),
  );
  return (
    spray(300, 200, 290, 210, "#f0a060", 0.75) +
    pigment(
      placed(
        300,
        196,
        1.04,
        -5,
        inked(
          "M-150-136C-90-160 90-160 150-136 176-60 176 60 150 136 90 160-90 160-150 136-176 60-176-60-150-136Z",
          "#f4d8a4",
          spray(-50, -70, 130, 80, "#fffbe8", 0.9) +
            stroke("M-150-84Q0-94 150-84M-156-46Q0-54 156-46M-158-8Q0-14 158-8", 4, "#c89a60"),
          12,
        ) +
          rows.map((spot) => wedge(...spot)).join("") +
          inked(
            "M-196 34-158 52-120 26-80 54-38 28 6 56 48 30 92 56 134 28 166 50 196 32C206 90 196 150 168 170 90 192-90 192-168 170-196 150-206 90-196 34Z",
            "#c8783c",
            spray(-70, 90, 110, 50, "#ffc890", 0.8),
            12,
          ) +
          [-96, 0, 96]
            .map(
              (x) =>
                oval(x, 118, 33, 33, COAL) +
                oval(x, 118, 27, 27, "#a8542c") +
                stroke(
                  `M${x - 14} 126Q${x} 96 ${x + 14} 126M${x} 104V136M${x - 12} 112H${x + 12}`,
                  6,
                  "#fbe0b0",
                ),
            )
            .join(""),
      ) +
        inked("M30 60 66 44 84 74 52 92Z", "#c8783c", "", 8) +
        inked("M528 76 566 92 552 124 520 112Z", "#c8783c", "", 8) +
        inked("M536 340 572 324 584 356 554 372Z", "#c8783c", "", 8),
    )
  );
};

const lawPillar = () => {
  const reader = (x, look, robe, hair) =>
    townsman(x, 398, 0.92, look, {
      robe,
      hair,
      arms: [
        [
          [32, -132],
          [66, -158],
        ],
      ],
    });
  const people = [reader(108, 1, "#d8801c", "bun"), reader(500, -1, "#2c8a90", "short")];
  const text = Array.from({ length: 8 }, (unused, row) =>
    Array.from(
      { length: 8 },
      (alsoUnused, k) =>
        `M${226 + k * 21} ${188 + row * 24}${(k * 3 + row) % 4 === 0 ? "l9 9m0-9l-9 9" : (k + row) % 2 === 0 ? "v11" : "h10"}`,
    ).join(""),
  ).join("");
  const figure = "#f8d8a0";
  return (
    spray(300, 200, 280, 220, "#fff8e8", 0.9) +
    pigment(
      inked(
        "M196 404 206 90C208 26 250 4 302 4S392 28 396 90L408 404Z",
        "#2c2a34",
        spray(240, 200, 30, 180, "#8a90a8", 0.7),
        11,
      ) +
        stroke("M212 168H392", 8, figure) +
        box(318, 112, 50, 50, figure, "", 5) +
        inked("M312 164V96Q316 74 338 72 362 74 364 112H336V164Z", figure, "", 4) +
        oval(334, 56, 13, 14, figure) +
        fill("M316 42 334 20 352 42Z", figure) +
        bar(328, 88, 292, 84, 9, figure, 4) +
        bar(286, 104, 296, 62, 7, "#ff9a2c", 4) +
        inked("M232 164C230 120 236 84 250 80 264 84 268 120 266 164Z", figure, "", 4) +
        oval(250, 62, 12, 13, figure) +
        fill("M236 56Q250 36 266 56Z", figure) +
        bar(254, 94, 280, 86, 9, figure, 4) +
        fill("M-10 394H612V420H-10Z", "#a8886a") +
        box(172, 384, 260, 26, "#6a6470", "", 9) +
        people.map(({ paint }) => paint).join(""),
    ) +
    fineLines(stroke(text, 5, figure) + people.map(({ lines }) => lines).join(""))
  );
};

export const TECHS = {
  Court: { seed: 416, draw: halfRing },
  "Clay Tablet": { seed: 417, draw: pillowTablet },
  "Code of Laws": { seed: 418, draw: lawPillar },
};
