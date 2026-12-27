import { stroke, fill, spray, oval, dots, pigment, COAL, fineLines } from "../paint.mjs";
import { line, within, placed } from "../shapes.mjs";
import { rimmed, rimmedLimbs, inked } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";
import { bar } from "../workshop_parts.mjs";

const sweetPastries = () => {
  const plait = Array.from({ length: 7 }, (unused, k) => {
    const x = 66 + k * 38;
    return placed(
      x,
      116 + (k % 2 === 0 ? -14 : 14),
      1,
      k % 2 === 0 ? 34 : -34,
      inked(
        "M-42 0C-30-28 30-28 42 0 30 28-30 28-42 0Z",
        "#d8842c",
        spray(-6, -10, 34, 12, "#ffe0a0", 0.95),
        8,
      ),
    );
  }).join("");
  const spiral = Array.from({ length: 46 }, (unused, k) => {
    const angle = k * 0.42;
    return [440 + Math.cos(angle) * k * 1.72, 128 + Math.sin(angle) * k * 1.6];
  });
  const bee = (x, y, turn) =>
    placed(
      x,
      y,
      1,
      turn,
      oval(-4, -13, 9, 13, "#e8f0f0", `stroke="${COAL}" stroke-width="3"`) +
        oval(9, -12, 8, 12, "#e8f0f0", `stroke="${COAL}" stroke-width="3"`) +
        oval(0, 0, 18, 11, "#f8c830", `stroke="${COAL}" stroke-width="4"`) +
        stroke("M-5-9V9M5-9V9", 5, COAL),
    );
  return (
    spray(300, 210, 340, 230, "#4a2010", 0.9) +
    pigment(
      inked(
        "M22 56C180 22 420 18 576 52 596 160 594 280 574 362 420 392 180 392 26 362 6 270 6 160 22 56Z",
        "#6a3418",
        spray(200, 100, 260, 120, "#a4602c", 0.6),
        10,
      ) +
        plait +
        oval(440, 128, 92, 86, COAL) +
        oval(440, 128, 84, 78, "#f0b850") +
        stroke(line(spiral), 11, "#8a3c10") +
        inked(
          "M96 330C90 240 180 206 268 212 352 218 402 270 396 334 300 350 190 350 96 330Z",
          "#e8a048",
          spray(210, 250, 100, 40, "#ffe8b0", 0.95),
          10,
        ) +
        Array.from(
          { length: 12 },
          (unused, k) =>
            oval(106 + k * 26, 332 + Math.sin((k / 11) * Math.PI) * 14, 14, 13, COAL) +
            oval(106 + k * 26, 332 + Math.sin((k / 11) * Math.PI) * 14, 9, 8, "#c87428"),
        ).join("") +
        [
          [214, 262],
          [250, 244],
          [286, 262],
        ]
          .map(([x, y]) => oval(x, y, 17, 13, COAL) + oval(x, y, 11, 8, "#c8283c"))
          .join(""),
    ) +
    fineLines(
      stroke("M380 86Q404 62 436 58M396 176Q420 196 450 194", 6, "#fff0c0") +
        bee(500, 262, -20) +
        bee(536, 316, 16) +
        bee(450, 322, 30) +
        bee(330, 46, -12) +
        stroke("M160 272 150 300M190 262 184 296M310 264 318 298M340 276 352 304", 6, "#a4561c"),
    )
  );
};

const crossedLoaf = () =>
  spray(300, 190, 320, 210, "#b86a24", 0.85) +
  pigment(
    bar(470, 330, 620, 404, 32, "#8a5a30") +
      inked(
        "M70 280C150 230 430 230 520 290 540 330 500 372 420 384 300 398 150 392 90 360 50 336 48 300 70 280Z",
        "#c89458",
        spray(200, 300, 160, 50, "#f0c890", 0.7),
        10,
      ) +
      inked(
        "M92 214C92 110 180 48 296 46 414 46 502 112 504 214 506 296 420 342 298 342 174 342 92 296 92 214Z",
        "#d8842c",
        spray(236, 126, 170, 110, "#ffd890", 0.95) + spray(430, 290, 130, 80, "#7a2c10", 0.8),
        12,
      ) +
      rimmed(
        [
          [186, 104, 8],
          [270, 176, 34],
          [330, 222, 34],
          [410, 290, 8],
        ],
        "#fbecc4",
        "#6a2408",
        10,
      ) +
      rimmed(
        [
          [410, 104, 8],
          [330, 172, 34],
          [270, 222, 34],
          [186, 290, 8],
        ],
        "#fbecc4",
        "#6a2408",
        10,
      ) +
      oval(299, 198, 26, 24, "#fbecc4") +
      inked(
        "M20 372C14 336 40 312 74 318 104 324 116 350 108 384 78 396 44 392 20 372Z",
        "#fbecc4",
        spray(30, 370, 30, 30, "#d8842c", 0.9),
        9,
      ),
  ) +
  fineLines(
    dots(
      [
        [300, 86],
        [270, 104],
        [330, 102],
        [300, 122],
        [150, 200],
        [170, 224],
        [146, 236],
        [440, 196],
        [456, 222],
        [430, 236],
        [280, 296],
        [312, 304],
        [298, 276],
      ],
      5,
      "#6a2408",
    ) +
      dots(
        [
          [50, 350],
          [70, 340],
          [84, 366],
          [60, 370],
        ],
        5,
        "#c89458",
      ) +
      stroke(
        "M200 36C184 20 212 14 198-4M300 30C284 14 314 8 298-8M400 36C384 20 412 14 398-4",
        8,
        "#f4ead8",
      ) +
      stroke("M530 366 600 398", 4, "#e8b878"),
  );

const grindingWoman = () => {
  const woman = inPose("kneeling", {
    at: [178, 214],
    size: 1.1,
    skin: "#2a120a",
    light: "#a8582c",
    pelt: "#1f7a78",
    hair: "bun",
    chest: [40, -66],
    head: [76, -120],
    arms: [
      [
        [76, -4],
        [140, 48],
      ],
      [
        [66, 2],
        [122, 52],
      ],
    ],
  });
  return (
    spray(360, 240, 280, 180, "#f8e8c8", 0.55) +
    pigment(
      fill("M-10 336C160 318 440 322 612 336V420H-10Z", "#5a2412") +
        inked(
          "M284 292C330 318 420 324 566 262L584 318C560 372 330 386 290 362 272 340 272 312 284 292Z",
          "#8a8078",
          spray(400, 330, 130, 30, "#c8c0b8", 0.8),
          11,
        ) +
        fill("M340 306C420 306 480 290 556 262L560 280C500 314 420 324 340 316Z", "#fffaf0") +
        inked(
          "M430 372C450 340 480 344 500 324 530 338 560 350 592 376 540 392 480 392 430 372Z",
          "#fffaf0",
          spray(520, 380, 60, 16, "#d8c0a0", 0.8),
          7,
        ) +
        woman.paint +
        placed(
          332,
          278,
          1,
          10,
          inked(
            "M-56 0C-50-26 50-26 56 0 50 24-50 24-56 0Z",
            "#c8b8a8",
            spray(-14, -10, 34, 12, "#ffffff", 0.8),
            9,
          ),
        ) +
        rimmedLimbs(
          [
            [
              [296, 262, 15],
              [306, 278, 13],
            ],
            [
              [318, 262, 15],
              [328, 280, 13],
            ],
          ],
          "#2a120a",
          "#e8a070",
          4,
        ) +
        oval(498, 118, 72, 72, COAL) +
        oval(498, 118, 63, 63, "#d89c50") +
        oval(498, 118, 50, 50, "#fbf0d8") +
        inked("M30 336C20 290 34 270 44 262H88C100 272 112 296 102 336Z", "#e8b868", "", 9) +
        stroke("M46 264H88", 9, "#c8281a"),
    ) +
    fineLines(
      woman.lines +
        within(
          oval(498, 118, 50, 50, COAL),
          stroke(
            "M440 90H560M440 108H560M440 126H560M440 144H560M464 60V180M482 60V180M500 60V180M518 60V180M536 60V180",
            3.5,
            "#a87440",
          ),
        ) +
        dots(
          [
            [470, 210],
            [500, 204],
            [526, 214],
            [486, 232],
            [514, 238],
            [498, 258],
            [540, 244],
            [456, 236],
            [400, 250],
            [420, 230],
            [384, 232],
          ],
          5,
          "#fffaf0",
        ),
    )
  );
};

export const TECHS = {
  Pastry: { seed: 319, draw: sweetPastries },
  Bread: { seed: 320, draw: crossedLoaf },
  Flour: { seed: 321, draw: grindingWoman },
};
