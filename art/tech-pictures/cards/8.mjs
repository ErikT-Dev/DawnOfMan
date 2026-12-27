import { ground, stagAt, bison, villager } from "../background.mjs";
import { person } from "../figures.mjs";
import { tufts, fur } from "../fur.mjs";
import {
  stroke,
  fill,
  spray,
  oval,
  hand,
  dots,
  pigment,
  shaded,
  COAL,
  CREAM,
  BLOOD,
  strokes,
  fineLines,
} from "../paint.mjs";
import { shape, limbs, placed, around } from "../shapes.mjs";

const circleFromAbove = () => {
  const sitter = (k) => {
    const cloak = ["#efe3c8", "#e0a848"][k % 2];
    const angle = (k * Math.PI) / 4 + 0.39;
    return placed(
      300 + 190 * Math.cos(angle),
      204 + 136 * Math.sin(angle),
      1,
      k * 45 + 112,
      limbs(
        [
          [
            [-16, 20, 24],
            [-20, 58, 19],
            [-18, 72, 15],
          ],
          [
            [16, 20, 24],
            [20, 58, 19],
            [18, 72, 15],
          ],
          [
            [-40, 8, 20],
            [-48, 34, 16],
            [-40, 52, 13],
          ],
          [
            [40, 8, 20],
            [48, 34, 16],
            [40, 52, 13],
          ],
        ],
        COAL,
      ) +
        shaded(
          fill(
            shape([
              [0, -28],
              [42, -18],
              [54, 8],
              [36, 36],
              [0, 42],
              [-36, 36],
              [-54, 8],
              [-42, -18],
            ]),
            cloak,
          ),
          strokes(tufts(k + 3, 26, -50, -20, 100, 44, 0, 15), 4, "#8a5426"),
        ) +
        oval(0, -2, 23, 24, COAL) +
        dots(
          [
            [-22, 27],
            [-11, 31],
            [0, 32],
            [11, 31],
            [22, 27],
          ],
          4.4,
          BLOOD,
        ),
    );
  };
  const all = Array.from({ length: 8 }, (unused, k) => sitter(k)).join("");
  const footprint = (x, y, turn) =>
    placed(
      x,
      y,
      0.75,
      turn,
      oval(0, 6, 7, 13, "#17100c") +
        dots(
          [
            [-6, -12],
            [0, -14],
            [6, -11],
          ],
          3,
          COAL,
        ),
    );
  return (
    spray(300, 204, 200, 150, "#c9862e", 0.75) +
    `<g opacity=".75">${fineLines(
      bison(62, 50, 0.6, "#c07a34", "#2a0e06") +
        bison(540, 50, 0.6, "#c07a34", "#2a0e06", -1) +
        stagAt(548, 350, 0.2, "#d8a04c", -1),
    )}</g>` +
    hand(40, 214, 0.6, -10, "#e0a848") +
    hand(562, 206, 0.6, 10, "#e0a848") +
    pigment(oval(300, 204, 44, 32, "#17100c") + all) +
    fineLines(
      dots(around(10, 300, 204, 30, 20), 5, "#e0a848") +
        dots(around(5, 300, 204, 13, 8), 5, CREAM) +
        [
          [34, 382, 62],
          [62, 366, 62],
          [80, 388, 62],
          [106, 358, 62],
          [120, 376, 62],
          [500, 384, -60],
          [528, 392, -60],
        ]
          .map((spot) => footprint(...spot))
          .join("") +
        dots(around(44, 300, 204, 282, 190), 3.6, CREAM),
    )
  );
};

const groomingPair = () => {
  const child = person({
    size: 1.12,
    skin: "#a43c1e",
    pelt: "#efe3c8",
    hair: "long",
    hip: [404, 330],
    chest: [410, 232],
    head: [430, 168],
    turn: 12,
    arms: [
      [
        [462, 270],
        [502, 306],
      ],
    ],
    legs: [
      [
        [482, 270],
        [500, 366],
        [540, 378],
      ],
      [
        [476, 300],
        [470, 368],
        [510, 380],
      ],
    ],
    skirt: 0.4,
  });
  const comber = person({
    size: 1.2,
    skin: COAL,
    light: "#8a4626",
    pelt: "#c8742e",
    hair: "bun",
    seed: 9,
    hip: [180, 318],
    chest: [198, 204],
    head: [222, 134],
    turn: 8,
    arms: [
      [
        [270, 206],
        [354, 220],
      ],
      [
        [262, 256],
        [352, 270],
      ],
    ],
    legs: [
      [
        [270, 272],
        [286, 366],
        [328, 378],
      ],
      [
        [254, 312],
        [226, 372],
        [268, 382],
      ],
    ],
    skirt: 0.4,
  });
  return (
    spray(300, 230, 280, 190, "#f0cc80", 0.7) +
    `<g opacity=".75">${fineLines(
      bison(70, 60, 0.62, "#7a3a20", "#2a140c") +
        villager(540, 116, 0.7, "#5a2414", "#a43c1e", -1) +
        villager(500, 120, 0.6, "#7a3a20", "#4a2010") +
        villager(574, 122, 0.56, "#7a3a20", "#4a2010", -1),
    )}</g>` +
    hand(50, 214, 0.62, -12, "#8c2a17") +
    pigment(ground(394, "#6a3018") + child.paint + comber.paint) +
    fineLines(
      child.lines +
        comber.lines +
        stroke("M372 214 384 196M374 228 392 212M368 262 388 250M368 278 390 270", 4, CREAM) +
        stroke(
          "M296 30Q306 18 316 30 326 18 336 30M346 48Q354 38 362 48 370 38 378 48M256 58Q264 48 272 58 280 48 288 58",
          4,
          COAL,
        ) +
        dots(
          around(9, 0, 0, 0, 0).map((unused, k) => [296 + k * 13, 96 + (k % 2) * 10]),
          4,
          BLOOD,
        ) +
        strokes(tufts(9, 50, 10, 390, 580, 12, 2, -14), 2.8, "#4a2010"),
    )
  );
};

const heldBaby = () => {
  const SKIN = "#b8502a";
  const mother =
    limbs(
      [
        [
          [300, 430, 250],
          [296, 330, 214],
          [290, 262, 150],
        ],
        [
          [256, 262, 124],
          [244, 196, 104],
        ],
      ],
      SKIN,
    ) +
    fill(
      "M172 130C170 70 230 36 290 56 326 70 338 100 336 128L352 156 336 164 336 184C322 208 280 214 250 202 200 196 174 166 172 130Z",
      SKIN,
    );
  const hair = fill(
    "M334 108C326 50 260 22 202 46 142 72 138 150 148 210 152 280 130 340 104 420L196 420C214 350 222 280 212 220 206 170 220 130 260 116 290 112 320 116 334 108Z",
    COAL,
  );
  const baby =
    fill(
      "M330 214C330 172 372 146 414 160 452 174 462 214 444 244 424 272 370 276 346 254 334 244 330 230 330 214Z",
      "#efd4a4",
    ) +
    limbs(
      [
        [
          [392, 260, 90],
          [386, 316, 110],
          [370, 366, 100],
        ],
        [
          [366, 280, 34],
          [322, 262, 28],
          [292, 244, 20],
        ],
      ],
      "#efd4a4",
    );
  const arms = limbs(
    [
      [
        [196, 300, 70],
        [230, 392, 66],
        [340, 400, 56],
        [440, 372, 42],
      ],
      [
        [430, 380, 20],
        [462, 356, 14],
      ],
      [
        [436, 372, 20],
        [476, 372, 14],
      ],
      [
        [430, 384, 20],
        [470, 392, 14],
      ],
    ],
    "#8c3418",
  );
  return (
    spray(320, 210, 260, 220, "#c9903e", 0.95) +
    `<g opacity=".6">${fineLines(
      bison(66, 56, 0.6, "#c07a44", "#2a1710") +
        stagAt(536, 60, 0.22, "#c9a67a", -1) +
        villager(542, 340, 1, "#a4683a", "#6a4630", -1),
    )}</g>` +
    hand(54, 214, 0.62, -10, "#c2562f") +
    hand(546, 200, 0.62, 10, "#c2562f") +
    pigment(
      shaded(
        mother,
        spray(280, 150, 80, 60, "#e08a50", 0.8) + spray(300, 400, 180, 90, "#5a1f10", 0.85),
      ) +
        hair +
        shaded(
          baby,
          spray(420, 190, 60, 40, "#fff2d0", 0.8) + spray(390, 350, 90, 50, "#a4683a", 0.7),
        ) +
        fill(
          "M334 200C340 156 396 134 436 164 420 170 408 164 396 172 380 168 366 178 352 180 344 184 340 194 334 200Z",
          COAL,
        ) +
        shaded(arms, spray(330, 380, 120, 20, "#c8643a", 0.8)),
    ) +
    fineLines(
      stroke("M282 128Q298 138 314 128", 6, COAL) +
        stroke("M276 104Q296 92 318 104", 6, COAL) +
        stroke("M312 184Q324 186 334 178", 5, "#3a0e06") +
        stroke("M240 152 280 160M240 166 276 174", 6, CREAM) +
        stroke("M366 212Q376 220 386 212M412 212Q422 220 432 212", 5, COAL) +
        stroke("M390 238Q400 246 410 238", 4.5, "#8c2a17") +
        oval(358, 230, 9, 6, "#d87a54") +
        oval(436, 230, 8, 6, "#d87a54") +
        strokes(tufts(5, 60, 130, 60, 60, 330, -4, 26), 3, "#5a3420") +
        fur(6, 26, 336, 300, 96, 50, 2, 13, 3, ["#a4683a", "#fff2d0"]) +
        stroke("M214 326 256 304M220 342 262 320M228 358 270 338", 6, CREAM) +
        dots(around(7, 270, 232, 58, 34, 0.5, 2.8), 7, CREAM) +
        dots(around(30, 310, 204, 218, 178, Math.PI * 0.92, Math.PI * 2.08), 5, CREAM) +
        dots(around(24, 310, 204, 244, 196, Math.PI * 0.97, Math.PI * 2.03), 3.6, "#e0a848"),
    )
  );
};

export const TECHS = {
  Group: { seed: 27, draw: circleFromAbove },
  Sociality: { seed: 28, draw: groomingPair },
  "Parental Care": { seed: 29, draw: heldBaby },
};
