import {
  stroke,
  fill,
  spray,
  oval,
  dots,
  pigment,
  COAL,
  CREAM,
  strokes,
  fineLines,
} from "../paint.mjs";
import { placed } from "../shapes.mjs";
import { rimmed, inked } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";
import { bar, puffs } from "../workshop_parts.mjs";

const shieldWall = () => {
  const places = [62, 181, 300, 419, 538];
  const tones = ["#a8281a", "#c88a2c", "#a8281a", "#c88a2c", "#a8281a"];
  const spear = (x, tip) =>
    bar(x, 130, x, tip + 40, 9, "#8a5a30", 6) +
    inked(
      `M${x} ${tip}L${x + 15} ${tip + 32} ${x} ${tip + 54} ${x - 15} ${tip + 32}Z`,
      "#6a7a88",
      spray(x - 5, tip + 26, 8, 22, "#e8f4fc", 0.9),
      7,
    );
  const helmet = (x) =>
    puffs([[x, 100, 27]], "#5a2a18", COAL, 6) +
    inked(
      `M${x - 32} 98C${x - 32} 52 ${x + 32} 52 ${x + 32} 98Z`,
      "#d89c40",
      spray(x - 10, 74, 14, 14, "#fff0b8", 0.9),
      7,
    );
  return (
    pigment(
      stroke("M-10 398H612", 14, "#5a3a24") +
        [30, 121, 240, 359, 478, 572].map((x, k) => spear(x, [22, 6, 16, 4, 18, 10][k])).join("") +
        places.map(helmet).join("") +
        places
          .flatMap((x) =>
            [-24, 24].map((dx) =>
              rimmed(
                [
                  [x + dx, 330, 24],
                  [x + dx, 380, 22],
                  [x + dx + 14, 386, 17],
                ],
                "#4a2414",
                COAL,
                7,
              ),
            ),
          )
          .join("") +
        places
          .map((x, k) => {
            const area = `M${x - 57} 118Q${x} 104 ${x + 57} 118V338Q${x} 352 ${x - 57} 338Z`;
            return (
              inked(area, tones[k], spray(x - 26, 180, 30, 90, "#ffe8c0", 0.6), 11) +
              oval(x, 228, 27, 27, COAL) +
              oval(x, 228, 20, 20, "#c8d0d8") +
              spray(x - 6, 220, 12, 12, "#ffffff", 0.95)
            );
          })
          .join(""),
    ) +
    fineLines(
      places
        .map(
          (x, k) =>
            stroke(
              `M${x - 42} 136H${x + 42}V322H${x - 42}Z`,
              5,
              k % 2 === 0 ? "#f4c860" : "#5a1c10",
            ) +
            stroke(
              `M${x - 38} 142 ${x - 24} 200M${x + 38} 142 ${x + 24} 200M${x - 38} 316 ${x - 24} 258M${x + 38} 316 ${x + 24} 258`,
              6,
              k % 2 === 0 ? "#f4c860" : "#5a1c10",
            ) +
            stroke(`M${x - 14} 100H${x - 4}M${x + 6} 100H${x + 16}`, 5, CREAM),
        )
        .join(""),
    )
  );
};

const ironInEarth = () => {
  const steel = "#a8b8c4";
  const shine = (x, y, rx, ry) => spray(x, y, rx, ry, "#ffffff", 0.95);
  const crow = placed(
    500,
    60,
    1,
    0,
    inked(
      "M-60 26C-40-6-10-20 18-18 24-36 48-40 58-24L82-16 58-10C54 16 20 32-14 26L-54 42Z",
      "#17100c",
      spray(-6, -4, 30, 10, "#5a6a88", 0.9),
      5,
    ),
  );
  return (
    spray(300, 190, 330, 210, "#c8702c", 0.95) +
    pigment(
      placed(
        150,
        0,
        1,
        0,
        bar(0, 100, 0, 352, 17, "#6a3418", 9) +
          inked("M-10 4 0-26 10 4 12 70H-12Z", steel, "", 8) +
          inked(
            "M8 66C46 40 84 40 104 66 116 110 104 158 78 178 60 150 40 138 8 136Z",
            steel,
            shine(60, 80, 30, 40),
            10,
          ) +
          inked("M-10 84-66 70-52 100-10 116Z", steel, "", 9) +
          bar(-14, 72, 14, 72, 9, "#c84a1c", 5) +
          bar(-14, 130, 14, 130, 9, "#c84a1c", 5),
      ) +
        placed(
          330,
          0,
          1,
          16,
          bar(0, -30, 0, 250, 13, "#8a4a20", 8) +
            bar(-7, 60, 7, 60, 32, "#f0d8a0", 6) +
            inked("M-15 240 0 226 15 240 24 292 0 400-24 292Z", steel, shine(-6, 290, 12, 40), 9),
        ) +
        placed(
          480,
          0,
          1,
          -8,
          bar(0, 126, 0, 196, 24, "#5a1f12", 9) +
            bar(-22, 118, 22, 118, 20, "#e0a83c", 8) +
            bar(-54, 208, 54, 208, 18, "#e0a83c", 9) +
            inked("M-34 218H34L30 320 0 400-30 320Z", steel, shine(-14, 270, 14, 60), 10),
        ) +
        crow +
        inked(
          "M-10 356C40 332 110 326 160 340 220 320 270 334 330 344 390 322 450 328 500 338 550 326 590 336 612 350V420H-10Z",
          "#4a2412",
          spray(300, 350, 300, 20, "#a8622c", 0.8),
          10,
        ),
    ) +
    fineLines(
      stroke("M480 226 484 330M262 270 248 330", 5, "#5a6a78") +
        stroke("M206 60 196 84M228 116 216 140M496 250 490 280M262 292 256 306", 6, "#c84a1c") +
        stroke("M464 138 488 142M466 152 490 156M466 166 492 170", 5, "#f0c860") +
        dots([[542, 36]], 4, CREAM) +
        stroke("M486 86V104M500 84V104", 5, COAL) +
        strokes(
          [
            [130, 344, -14, 10],
            [172, 342, 12, 12],
            [256, 346, -14, 12],
            [440, 342, -12, 12],
            [520, 344, 12, 12],
          ],
          5,
          "#c88a50",
        ),
    )
  );
};

const broadSword = () => {
  const fighter = inPose("kneeling", {
    at: [118, 288],
    size: 0.92,
    skin: "#2a120a",
    light: "#b06030",
    pelt: "#c8281a",
    hair: "long",
    chest: [22, -72],
    head: [50, -118],
    arms: [
      [
        [62, -60],
        [98, -104],
      ],
      [
        [58, -44],
        [92, -92],
      ],
    ],
  });
  return (
    spray(370, 200, 210, 230, "#4a180c", 0.85) +
    pigment(
      fill("M-10 372H612V420H-10Z", "#4a1c10") +
        fighter.paint +
        inked(
          "M326 118H414L408 316 370 398 332 316Z",
          "#b8c8d4",
          spray(346, 210, 18, 110, "#ffffff", 0.98) + spray(404, 250, 16, 120, "#4a6070", 0.9),
          13,
        ) +
        inked("M362 124H378L376 330 370 350 364 330Z", "#6a8090", "", 4) +
        bar(370, 34, 370, 100, 28, "#8a2418", 11) +
        oval(370, 20, 32, 25, COAL) +
        oval(370, 20, 24, 17, "#f0b840") +
        rimmed(
          [
            [262, 124, 20],
            [300, 108, 25],
            [370, 104, 29],
            [440, 108, 25],
            [478, 124, 20],
          ],
          "#f0b840",
          COAL,
          12,
        ) +
        inked("M296 392C310 366 340 360 370 370 400 358 432 366 448 392Z", "#6a3418", "", 8),
    ) +
    fineLines(
      fighter.lines +
        stroke("M356 44 384 52M356 58 384 66M356 72 384 80", 6, "#f4d890") +
        oval(370, 105, 10, 10, "#1f8a84") +
        stroke("M470 180 498 168M476 220H508M470 262 498 274M262 180 240 172", 8, "#fbe8b0"),
    )
  );
};

export const TECHS = {
  "Heavy Shield": { seed: 334, draw: shieldWall },
  "Iron Weapons": { seed: 335, draw: ironInEarth },
  Sword: { seed: 336, draw: broadSword },
};
