import { stroke, spray, oval, dots, pigment, COAL, fineLines } from "../paint.mjs";
import { line, placed } from "../shapes.mjs";
import { inked } from "../small_parts.mjs";
import { bar } from "../workshop_parts.mjs";

const bronzeSuit = () => {
  const shine = (x, y, rx, ry) => spray(x, y, rx, ry, "#fff4c0", 0.98);
  const greave = (x, look) =>
    placed(
      x,
      0,
      1,
      0,
      inked(
        "M-24 292C-8 280 18 280 30 292 36 330 22 372 14 398H-16C-30 366-34 330-24 292Z",
        "#d88a28",
        shine(-8, 330, 12, 40),
        10,
      ) + stroke("M4 300V384", 6, "#8a4a14"),
      look,
    );
  const area =
    "M206 112C230 104 250 100 262 104 276 132 324 132 338 104 350 100 370 104 394 112 412 134 412 158 396 178 400 210 398 240 412 270 380 292 220 292 188 270 202 240 200 210 204 178 188 158 188 134 206 112Z";
  return (
    spray(300, 220, 280, 220, "#3a160a", 0.95) +
    pigment(
      greave(238, 1) +
        greave(362, -1) +
        inked(
          "M196 74C170 60 176 14 224 2 300-16 376 0 406 40 420 66 418 96 408 112 396 80 372 50 330 44 284 40 240 50 196 74Z",
          "#c8281a",
          "",
          9,
        ) +
        inked(
          area,
          "#e09a30",
          shine(246, 160, 40, 36) +
            shine(346, 160, 34, 34) +
            spray(300, 280, 110, 26, "#7a3a10", 0.8),
          13,
        ) +
        inked(
          "M244 98C240 44 268 22 302 22S364 44 360 98L340 104V74L316 66 310 92H294L288 66 264 74V104Z",
          "#e8a838",
          shine(280, 44, 20, 16),
          9,
        ),
    ) +
    fineLines(
      stroke(
        "M216 172C232 200 284 202 298 174M302 174C316 202 368 200 384 172M300 186V266M262 214Q280 222 298 216M302 216Q320 222 338 214M264 240Q282 248 298 242M302 242Q318 248 336 240",
        7,
        "#7a3a10",
      ) +
        dots(
          [
            [214, 128],
            [222, 146],
            [386, 128],
            [378, 146],
            [214, 262],
            [242, 270],
            [270, 274],
            [330, 274],
            [358, 270],
            [386, 262],
          ],
          6,
          "#fff0b0",
        ) +
        stroke("M212 50 222 18M246 36 252 4M352 40 362 6M386 60 398 32", 5, "#6a120c"),
    )
  );
};

const crossedBronze = () => {
  const gold = "#e8a838";
  const shine = (x, y, rx, ry) => spray(x, y, rx, ry, "#fff8d0", 0.98);
  const rapier = placed(
    300,
    204,
    1.05,
    48,
    inked("M-19-110H19L14 130 0 214-14 130Z", gold, shine(-8, 0, 9, 130), 10) +
      stroke("M0-96V170", 6, "#8a4a14") +
      bar(0, -190, 0, -128, 22, "#17100c", 8, "#f4d8a0") +
      inked("M-46-126C-30-140 30-140 46-126L36-104H-36Z", gold, shine(-10, -120, 20, 8), 9) +
      oval(0, -204, 27, 20, COAL) +
      oval(0, -204, 19, 13, "#fbf4e2"),
  );
  const axe = placed(
    300,
    204,
    1.05,
    -48,
    bar(0, -150, 0, 214, 23, "#f0d8a8", 10) +
      inked("M-34-196H34V-140H-34Z", gold, "", 10) +
      inked(
        "M-32-192C-70-196-104-214-128-238-150-190-150-140-128-94-104-120-70-140-32-144Z",
        gold,
        shine(-100, -170, 34, 40),
        11,
      ) +
      bar(-38, -196, 38, -196, 13, "#fbd070", 8) +
      bar(-38, -140, 38, -140, 13, "#fbd070", 8),
  );
  return (
    spray(300, 204, 320, 220, "#2a0a06", 0.85) +
    pigment(axe + rapier) +
    fineLines(
      placed(
        300,
        204,
        1.05,
        -48,
        stroke(
          "M-60-186Q-74-168-60-150M-124-214Q-142-166-124-118M-10 150 10 158M-10 168 10 176M-10 186 10 194",
          6,
          "#8a4a14",
        ),
      ) +
        placed(
          300,
          204,
          1.05,
          48,
          stroke("M-10-176 10-168M-10-160 10-152M-10-144 10-136", 5, "#f4d8a0"),
        ) +
        stroke("M300 40V14M270 50 258 28M330 50 342 28", 7, "#fbe0a0") +
        dots(
          [
            [300, 372],
            [276, 384],
            [324, 384],
          ],
          7,
          "#fbe0a0",
        ),
    )
  );
};

const spiralAndCrescent = () => {
  const gold = "#eca83a";
  const spiralAt = (x, y, look) =>
    Array.from({ length: 52 }, (unused, k) => {
      const angle = k * 0.42;
      return [x + look * Math.cos(angle) * k * 1.62, y + Math.sin(angle) * k * 1.62];
    });
  const coil = (x, y, look) => {
    const points = line(spiralAt(x, y, look));
    return oval(x, y, 92, 92, COAL) + stroke(points, 14, gold);
  };
  const pin = (x, y, turn) =>
    placed(
      x,
      y,
      1,
      turn,
      bar(0, 0, 0, 120, 9, gold, 6) + oval(0, -4, 17, 17, COAL) + oval(0, -4, 11, 11, "#1f9a94"),
    );
  return (
    spray(300, 200, 320, 220, "#5a3418", 0.85) +
    pigment(
      inked(
        "M296 42C286 180 340 262 430 262S574 180 564 42C590 60 604 100 600 150 594 268 520 344 430 344S266 268 260 150C256 100 270 60 296 42Z",
        gold,
        spray(330, 250, 50, 50, "#fff4c0", 0.95) + spray(550, 200, 40, 90, "#8a4a14", 0.7),
        12,
      ) +
        coil(108, 124, 1) +
        coil(196, 292, -1) +
        stroke("M70 200C50 260 60 300 104 316", 22, COAL) +
        stroke("M70 200C50 260 60 300 104 316", 13, gold) +
        oval(430, 118, 62, 62, COAL) +
        oval(430, 118, 53, 53, gold) +
        spray(414, 98, 40, 36, "#fff8e0", 0.98) +
        bar(430, 180, 430, 226, 13, gold) +
        pin(318, 384, -92) +
        pin(572, 370, 84),
    ) +
    fineLines(
      stroke("M286 130C290 250 360 318 430 318S570 250 574 130", 6, "#8a4a14") +
        stroke(
          "M300 210 322 196M326 254 344 236M364 288 376 268M408 304 412 282M452 304 448 282M496 288 484 268M534 254 516 236M560 210 538 196",
          6,
          "#8a4a14",
        ) +
        stroke("M400 128Q408 92 436 84", 6, "#fffbe8"),
    )
  );
};

export const TECHS = {
  "Bronze Armor": { seed: 340, draw: bronzeSuit },
  "Bronze Weapons": { seed: 341, draw: crossedBronze },
  "Bronze Jewelry": { seed: 342, draw: spiralAndCrescent },
};
