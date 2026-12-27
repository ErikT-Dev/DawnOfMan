import { blaze } from "../fire_and_stones.mjs";
import { tufts } from "../fur.mjs";
import {
  H,
  stroke,
  fill,
  spray,
  oval,
  pigment,
  COAL,
  CREAM,
  strokes,
  fineLines,
} from "../paint.mjs";
import { limbs, placed } from "../shapes.mjs";
import { rimmedLimbs, inked } from "../small_parts.mjs";
import { bar } from "../workshop_parts.mjs";
import { fighter, battlements } from "../realm_parts.mjs";

const fortOnCrag = () => {
  const walker = (x, y) =>
    bar(x + 9, y + 12, x + 9, y - 30, 4, "#fbf0d8", 4) +
    fill(`M${x - 8} ${y + 14}L${x - 5} ${y - 6}H${x + 5}L${x + 8} ${y + 14}Z`, "#1c5a90") +
    oval(x, y - 13, 7.5, 7.5, COAL);
  return (
    spray(300, 150, 300, 200, "#f8c070", 0.8) +
    pigment(
      inked("M196 420C240 330 316 300 312 240L372 240C372 310 300 340 330 420Z", "#fbe8b8", "", 8) +
        inked(
          "M-20 420V210L30 176 70 190 96 150 282 150 292 190 270 226 296 262 266 306 284 340 236 420Z",
          "#c8924c",
          spray(90, 220, 130, 110, "#ffe0a0", 0.8) +
            stroke(
              "M60 200 84 270 50 330M170 160 190 230 160 300 184 380M256 170 236 230",
              8,
              "#7a4a20",
            ),
          11,
        ) +
        inked(
          "M620 420V120L570 96 520 130 480 200 420 216 396 260 412 300 376 340 390 420Z",
          "#a87038",
          spray(520, 190, 90, 90, "#f8d08c", 0.8) +
            stroke("M520 150 500 230 540 300M450 226 466 300 430 370", 8, "#6a3c18"),
          11,
        ) +
        bar(188, 60, 188, 6, 8, "#5a2c14", 6) +
        inked("M192 8 262 20 236 32 262 46 192 50Z", "#fbf0d8", "", 7) +
        battlements(98, 82, 184, 74, 6, "#d8dce0", "#ffffff", "#7a8490") +
        battlements(82, 42, 62, 114, 3, "#c0c8d0", "#ffffff", "#7a8490") +
        battlements(236, 42, 62, 114, 3, "#c0c8d0", "#ffffff", "#7a8490") +
        fill("M176 154V124Q190 104 204 124V154Z", COAL) +
        [
          [288, 394],
          [262, 372],
          [306, 366],
          [280, 344],
          [318, 338],
          [308, 312],
        ]
          .map(([x, y]) => walker(x, y))
          .join("") +
        limbs(
          [
            [
              [470, 92, 26],
              [430, 58, 24],
              [370, 74, 8],
            ],
            [
              [470, 92, 26],
              [510, 58, 24],
              [572, 72, 8],
            ],
            [
              [470, 84, 30],
              [470, 116, 20],
              [470, 138, 34],
            ],
          ],
          "#2a1610",
        ) +
        oval(470, 70, 14, 14, "#fffaf0") +
        fill("M462 66 446 74 462 78Z", "#f0b838"),
    )
  );
};

const barredWall = () => {
  const ladder = (x, y, turn) =>
    placed(
      x,
      y,
      1,
      turn,
      bar(-90, -16, 90, -16, 9, "#c87a34") +
        bar(-90, 16, 90, 16, 9, "#c87a34") +
        [-68, -34, 0, 34, 68].map((step) => bar(step, -16, step, 16, 7, "#c87a34", 6)).join(""),
    );
  return (
    spray(300, 120, 330, 170, "#fff4d0", 0.8) +
    pigment(
      battlements(-14, 74, 628, 270, 11, "#8a98a8", "#d0dce8", "#4a5664") +
        battlements(172, 18, 80, 326, 3, "#a0aebc", "#e8f0f8", "#4a5664") +
        battlements(348, 18, 80, 326, 3, "#a0aebc", "#e8f0f8", "#4a5664") +
        inked(
          "M236 344V204Q300 128 364 204V344Z",
          "#7a4420",
          stroke("M268 160V344M300 150V344M332 160V344", 6, "#3a1a0c"),
          13,
        ) +
        bar(226, 236, 374, 236, 20, "#3c444e") +
        bar(226, 304, 374, 304, 20, "#3c444e") +
        fill("M-10 342H612V420H-10Z", "#7a5a30") +
        ladder(120, 372, 8) +
        ladder(478, 368, -10) +
        [
          [54, 130],
          [120, 130],
          [480, 130],
          [546, 130],
        ]
          .map(([x, y]) => fill(`M${x - 6} ${y + 14}h12v50h-12Z`, COAL))
          .join(""),
    )
  );
};

const fireTower = () => {
  const blower = fighter(140, 392, 0.92, -1, {
    tunic: "#1c6a80",
    trim: "#f8e4b0",
    skin: "#7a3a20",
    hair: "short",
    held: inked("M30-176C70-168 96-186 104-226L132-214C126-164 80-136 32-164Z", "#fbf0d8", "", 8),
    arms: [
      [
        [30, -122],
        [54, -156],
      ],
    ],
  });
  const foe = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      rimmedLimbs(
        [
          [
            [30, 8, 26],
            [66, 22, 18],
            [90, 20, 12],
          ],
          [
            [-20, -8, 16],
            [-46, 20, 13],
            [-70, 14, 11],
          ],
        ],
        "#c87a48",
      ) +
        inked("M-30-30C10-52 56-30 62 22L-10 24Q-34 0-30-30Z", "#6a2c8a", "", 9) +
        oval(-46, -30, 23, 22, COAL) +
        oval(-52, -26, 16, 15, "#c87a48") +
        oval(-59, -28, 4, 4, CREAM) +
        inked("M-72 6-120-6-74 20Z", "#d8e0e8", "", 6),
    );
  return (
    spray(300, 90, 260, 170, "#ffc040", 1) +
    pigment(
      inked(
        "M254 392 268 170H332L346 392Z",
        "#e8d4b0",
        spray(284, 260, 24, 110, "#ffffff", 0.7) +
          stroke(
            "M264 210H336M262 250H338M260 290H340M256 330H344M254 366H346M300 172V210M280 210V250M318 210V250M300 250V290M278 290V330M322 290V330M300 330V366",
            4.5,
            "#8a6a48",
          ),
        11,
      ) +
        inked("M240 130H360L340 178H260Z", "#8a4a20", "", 10) +
        [250, 283, 317, 350].map((x) => bar(x, 134, x, 104, 8, "#c87a34", 6)).join("") +
        bar(240, 106, 360, 106, 9, "#c87a34") +
        blaze(300, 92, 0.86) +
        inked("M262 72H338L322 104H278Z", "#2a2a30", "", 7) +
        fill("M290 232Q300 214 310 232V262H290Z", COAL) +
        fill("M-10 388H612V420H-10Z", "#5a2c18") +
        blower.paint +
        foe(496, 362, 1) +
        strokes(tufts(6, 34, 380, 396, 220, 12, 4, -34), 7, "#3c6a2c"),
    ) +
    fineLines(blower.lines)
  );
};

export const TECHS = {
  "Strategic Point": { seed: 395, draw: fortOnCrag },
  "Stone Wall": { seed: 396, draw: barredWall },
  "Watch Tower": { seed: 397, draw: fireTower },
};
