import { tufts } from "../fur.mjs";
import { stroke, fill, spray, oval, dots, pigment, COAL, strokes, fineLines } from "../paint.mjs";
import { limbs, within, placed } from "../shapes.mjs";
import { rimmedLimbs, inked } from "../small_parts.mjs";
import { bar, box, molten, sparks } from "../workshop_parts.mjs";
import { townsman } from "../trade_parts.mjs";

const castMan = () => {
  const bronze = "#c8842c";
  const body = [
    [
      [286, 206, 40],
      [274, 252, 32],
      [270, 306, 24],
      [252, 312, 16],
    ],
    [
      [314, 206, 40],
      [330, 252, 32],
      [326, 306, 24],
      [348, 312, 16],
    ],
    [
      [300, 206, 58],
      [300, 160, 60],
      [300, 124, 78],
    ],
    [
      [270, 116, 32],
      [240, 158, 26],
      [262, 202, 22],
    ],
    [
      [328, 114, 34],
      [390, 100, 27],
      [452, 78, 20],
      [474, 66, 13],
    ],
    [
      [300, 104, 26],
      [300, 84, 26],
    ],
  ];
  const admirer = (x, look, robe) =>
    townsman(x, 396, 0.7, look, {
      robe,
      hair: look === 1 ? "bun" : "short",
      arms: [
        [
          [32, -140],
          [54, -186],
        ],
      ],
    });
  const people = [
    admirer(70, 1, "#2c7a9a"),
    admirer(140, 1, "#d8301c"),
    admirer(520, -1, "#5a8a34"),
  ];
  return (
    spray(310, 170, 260, 200, "#fff4d0", 0.9) +
    pigment(
      box(212, 318, 176, 80, "#8a94a0", spray(270, 340, 70, 30, "#e8f0f8", 0.8), 11) +
        box(196, 308, 208, 20, "#a8b2bc", "", 9) +
        rimmedLimbs(body, bronze, "#2a1408", 12) +
        within(
          limbs(body, COAL),
          spray(284, 140, 24, 60, "#fff0a8", 1) +
            spray(272, 250, 14, 60, "#fff0a8", 0.9) +
            spray(322, 250, 12, 50, "#ffe890", 0.8) +
            spray(400, 88, 70, 12, "#fff0a8", 0.9),
        ) +
        oval(300, 56, 32, 36, "#2a1408") +
        oval(300, 56, 26, 30, bronze) +
        spray(292, 48, 16, 20, "#fff0a8", 0.9) +
        fill("M272 50C266 14 334 14 328 50L316 36H284Z", "#7a4414") +
        inked(
          "M262 190H338L332 236 300 246 268 236Z",
          "#8a5418",
          stroke("M284 194V238M300 194V242M316 194V238", 5, "#4a2408"),
          7,
        ) +
        people.map(({ paint }) => paint).join("") +
        inked(
          "M420 398 412 350 436 330 452 356 470 340 474 398Z",
          "#c8a080",
          oval(440, 384, 13, 22, "#6a4430"),
          8,
        ),
    ) +
    fineLines(
      stroke(
        "M276 130Q290 144 300 130 310 144 326 130M300 134V184M286 158H314M286 174H314M288 52H295M306 52H313M300 54V64M292 72H308",
        4.5,
        "#6a3a10",
      ) + people.map(({ lines }) => lines).join(""),
    )
  );
};

const openMould = () => {
  const axe = "M-28-104H28L30-30C34 14 58 42 92 54 62 96-62 96-92 54-58 42-34 14-30-30Z";
  const half = (x, turn, art) =>
    placed(
      x,
      268,
      1,
      turn,
      inked("M-108-124H108V120H-108Z", "#a8a094", spray(-30, -50, 90, 70, "#f0ece4", 0.8), 13) +
        art,
    );
  return (
    spray(180, 260, 200, 190, "#ffa040", 0.8) +
    pigment(
      fill("M-10 366H612V420H-10Z", "#d8a860") +
        half(
          166,
          -5,
          inked(axe, "#ff9a1c", spray(-10, 10, 56, 70, "#fff8c0", 1), 11) +
            stroke("M-62 60C-30 78 10 80 40 72", 8, "#fff8d8"),
        ) +
        half(436, 5, inked(axe, "#4a3e38", "", 9)) +
        [
          [80, 164],
          [252, 154],
          [350, 154],
          [522, 164],
        ]
          .map(([x, y], k) =>
            k < 2
              ? oval(x, y, 10, 10, COAL)
              : oval(x, y, 12, 12, COAL) + oval(x, y, 8, 8, "#f0ece4"),
          )
          .join("") +
        placed(
          -104,
          0,
          1,
          0,
          bar(400, 62, 704, 14, 17, "#7a4a24") +
            inked(
              "M292 60H410C408 112 380 128 350 128S296 112 292 60Z",
              "#4a5058",
              spray(326, 90, 22, 22, "#a8b4c0", 0.8),
              10,
            ) +
            oval(351, 60, 59, 15, COAL) +
            oval(351, 60, 50, 10, "#ffb030") +
            oval(338, 58, 26, 5, "#fff8c0") +
            molten([
              [292, 64, 14],
              [274, 84, 13],
              [270, 150, 11],
            ]),
        ),
    ) +
    fineLines(
      sparks(7, 14, 168, 136, 60, 34) +
        dots(
          tufts(4, 40, 0, 380, 600, 24, 0, 0).map(([x, y]) => [x, y]),
          2.6,
          "#8a5a2c",
        ),
    )
  );
};

const fallingHammer = () =>
  spray(250, 250, 250, 170, "#ffb040", 0.9) +
  pigment(
    inked(
      "M70 262H372C420 264 470 270 520 250 500 306 440 318 372 318L340 344 352 374H400V404H140V374H192L206 344 170 318C120 318 80 300 70 262Z",
      "#7a8a9c",
      spray(230, 274, 150, 24, "#ffffff", 0.9),
      13,
    ) +
      bar(160, 250, 320, 250, 17, "#ff9a24") +
      placed(
        250,
        152,
        1,
        -24,
        bar(40, 0, 372, 0, 30, "#b8682c") +
          stroke("M90-7H360", 6, "#f0b070") +
          box(-56, -74, 104, 148, "#9aa8b8", spray(-20, -30, 50, 60, "#ffffff", 0.9), 13) +
          fill("M-56 48H48V74H-56Z", "#5a6878") +
          fill("M-56-74H48V-50H-56Z", "#5a6878") +
          bar(-18, 0, 12, 0, 22, "#b8682c", 7),
      ) +
      strokes(
        [
          [134, 226, -54, -34],
          [116, 250, -66, -8],
          [170, 208, -20, -20],
          [384, 230, 56, -20],
          [370, 210, 44, -44],
          [396, 252, 60, 0],
        ],
        11,
        "#ffd850",
      ),
  ) +
  fineLines(sparks(11, 34, 270, 236, 230, 100, "#ffe078"));

export const TECHS = {
  "Bronze Sculpture": { seed: 410, draw: castMan },
  "Metal Casting": { seed: 411, draw: openMould },
  Hammer: { seed: 412, draw: fallingHammer },
};
