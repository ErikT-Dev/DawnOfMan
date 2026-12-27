import { ground } from "../background.mjs";
import { person } from "../figures.mjs";
import { flame, stone } from "../fire_and_stones.mjs";
import { tufts } from "../fur.mjs";
import {
  chance,
  dots,
  fill,
  fineLines,
  hand,
  oval,
  pigment,
  shaded,
  spray,
  stroke,
  strokes,
} from "../paint.mjs";
import {
  BLOOD,
  BONE,
  CHALK,
  CLAY,
  COAL,
  CREAM,
  OCHRE,
  RED_OCHRE,
  RUST,
  SOOT,
  STRAW,
} from "../palette.mjs";
import { bandsOn, bulk, farHerd, patch } from "../patches.mjs";
import { limb, limbs, placed } from "../shapes.mjs";

const meatRack = () => {
  const strip = (x, long, k) =>
    limb(
      [
        [x, 84, 26],
        [x + 3, 100 + long * 0.4, 36],
        [x - 4, 92 + long, 22],
      ],
      k % 2 === 0 ? "#8c2a17" : "#b5452a",
    ) +
    limb(
      [
        [x - 9, 104, 6],
        [x - 7, 100 + long * 0.5, 8],
        [x - 9, 80 + long, 5],
      ],
      "#efc9a0",
    );
  const longs = [150, 176, 138, 184, 160, 172, 142, 180, 152];
  const smoke = (x, turn) =>
    `<g opacity=".55">${stroke(`M${x} 340C${x - 26 * turn} 312 ${x + 30 * turn} 290 ${x} 262S${x + 22 * turn} 214 ${x - 6} 190`, 15, "#f8ecd0")}</g>`;
  const post = (x, lean) =>
    limb(
      [
        [x - lean, 396, 22],
        [x, 200, 18],
        [x + lean * 0.4, 66, 16],
      ],
      "#3a1a10",
    ) +
    limb(
      [
        [x, 104, 14],
        [x - 22, 60, 9],
      ],
      "#3a1a10",
    ) +
    limb(
      [
        [x, 104, 14],
        [x + 24, 58, 9],
      ],
      "#3a1a10",
    );
  return (
    spray(290, 190, 320, 190, "#f8e4b0", 0.7) +
    `<g opacity=".75">${fineLines(stroke("M566 170V300M540 200H592", 6, "#6a2c18") + oval(566, 160, 11, 12, "#6a2c18") + fill("M548 196H584L592 262H540Z", "#8c3a1a") + strokes(tufts(3, 9, 542, 250, 46, 10, 0, 20), 3, "#6a2c18"))}</g>` +
    pigment(
      ground(398, "#5a2a18") +
        smoke(170, 1) +
        smoke(300, -1) +
        smoke(400, 1) +
        post(50, 14) +
        post(508, -14) +
        longs.map((long, k) => strip(98 + k * 46, long, k)).join("") +
        limb(
          [
            [14, 84, 15],
            [280, 78, 16],
            [548, 84, 14],
          ],
          "#3a1a10",
        ) +
        flame(170, 392, 0.42, "#8c2a17", "#d8702a", "#f4dc90") +
        flame(300, 394, 0.46, "#8c2a17", "#d8702a", "#f4dc90") +
        flame(400, 392, 0.4, "#8c2a17", "#d8702a", "#f4dc90") +
        [130, 210, 260, 340, 364, 440]
          .map((x, k) => stone(x, 390, 17, 10, k % 2 === 0 ? "#6a4a3a" : "#8a6a54", "#e8d0b0"))
          .join(""),
    ) +
    fineLines(
      longs.map((long, k) => stroke(`M${88 + k * 46} 72 ${108 + k * 46} 98`, 4, CREAM)).join("") +
        [
          [76, 300],
          [120, 288],
          [536, 60],
          [478, 292],
          [250, 40],
          [340, 34],
          [150, 46],
          [430, 44],
        ]
          .map(
            ([x, y]) =>
              dots([[x, y]], 4.4, COAL) + stroke(`M${x} ${y}l-8-8M${x} ${y}l8-8`, 2.6, "#5a4a3c"),
          )
          .join(""),
    )
  );
};

const saltedJoint = () => {
  const roll = chance(23);
  const lumps = Array.from({ length: 46 }, () => {
    const x = 30 + roll() * 540;
    const top = 300 + ((x - 290) / 290) ** 2 * 84;
    return [x, top + 6 + roll() * (400 - top), 12 + roll() * 16, roll()];
  });
  const lump = ([x, y, r, tone]) =>
    fill(
      `M${x - r} ${y + r * 0.4}L${x - r * 0.5} ${y - r * 0.8} ${x + r * 0.6} ${y - r * 0.7} ${x + r} ${y + r * 0.2} ${x + r * 0.2} ${y + r * 0.8}Z`,
      tone < 0.45 ? BONE : tone < 0.75 ? CHALK : "#b8a68c",
    );
  const arm = [
    [
      [-30, -10, 70],
      [50, 34, 52],
      [116, 66, 40],
    ],
    [
      [116, 62, 40],
      [140, 84, 36],
      [148, 104, 20],
    ],
  ];
  const fingers = [
    [
      [124, 84, 17],
      [122, 112, 15],
      [130, 130, 11],
    ],
    [
      [142, 88, 17],
      [146, 118, 15],
      [148, 136, 11],
    ],
    [
      [152, 78, 17],
      [168, 104, 15],
      [164, 126, 11],
    ],
  ];
  const grains = Array.from({ length: 70 }, () => {
    const fall = roll();
    return [150 + (roll() - 0.45) * (30 + fall * 190), 140 + fall * 150];
  });
  return (
    spray(310, 210, 300, 190, "#c2662f", 0.6) +
    farHerd(
      [
        ["bison", 548, 170, 0.56, -1],
        ["bison", 480, 146, 0.4, -1],
      ],
      CLAY,
      0.55,
    ) +
    hand(50, 236, 0.56, -10, STRAW) +
    pigment(
      limb(
        [
          [390, 130, 40],
          [452, 82, 30],
          [494, 50, 32],
        ],
        CREAM,
      ) +
        oval(506, 34, 21, 19, CREAM) +
        oval(518, 62, 21, 18, CREAM) +
        patch(
          "M168 264C160 186 206 118 290 104 356 94 416 110 426 148 434 186 412 222 396 270L380 360H180Z",
          "#6a2212",
          spray(270, 140, 110, 56, RUST, 0.95) + spray(400, 270, 70, 100, COAL, 0.8),
        ) +
        oval(246, 236, 62, 70, CREAM) +
        patch(
          "M246 180C282 180 294 210 292 240 290 272 272 294 246 294 218 294 202 270 202 238 202 206 216 180 246 180Z",
          RED_OCHRE,
          spray(246, 260, 50, 40, SOOT, 0.7),
        ) +
        oval(244, 236, 19, 21, CREAM) +
        oval(244, 236, 9, 10, SOOT) +
        patch(
          "M0 408C40 366 90 346 150 324S250 300 330 300 460 322 520 348 580 380 600 408Z",
          CREAM,
          spray(300, 410, 330, 50, CLAY, 0.7),
        ) +
        lumps.map(lump).join("") +
        bulk(arm, COAL, { light: "#5a2f1a", shade: COAL }) +
        limbs(fingers, COAL),
    ) +
    fineLines(
      stroke("M318 124C356 116 388 122 402 138M334 146C362 140 384 146 394 158", 6, CLAY) +
        strokes(tufts(6, 24, 316, 160, 84, 110, -5, 14), 3.4, COAL) +
        dots(grains, 4, CHALK) +
        bandsOn(
          [
            [40, 28, 2.05, 24],
            [56, 37, 2.05, 23],
            [72, 45, 2.05, 21],
          ],
          6,
        ) +
        dots(
          Array.from({ length: 10 }, (unused, k) => [300 + k * 15, 30 + (k % 2) * 10]),
          3.4,
          STRAW,
        ),
    )
  );
};

const grainPit = () => {
  const roots = [
    [232, 330, 16],
    [286, 344, -20],
    [340, 326, 30],
    [262, 362, 8],
    [318, 366, -10],
    [370, 356, 24],
  ];
  const climber = person({
    size: 0.74,
    skin: "#5a1f10",
    light: "#c2562f",
    pelt: OCHRE,
    hair: "short",
    look: 1,
    hip: [412, 168],
    chest: [414, 104],
    head: [422, 66],
    arms: [
      [
        [440, 104],
        [458, 78],
      ],
      [
        [438, 128],
        [460, 104],
      ],
    ],
    legs: [
      [
        [440, 188],
        [444, 222],
        [462, 222],
      ],
      [
        [432, 210],
        [434, 252],
        [454, 252],
      ],
    ],
  });
  return (
    spray(300, 60, 320, 90, "#c98a4e", 0.5) +
    hand(56, 46, 0.5, -10, "#8c2a17") +
    pigment(
      fill("M0 118C120 106 200 116 300 112S520 116 600 108V408H0Z", "#4a2414") +
        fill(
          "M206 112C210 190 130 230 124 310 122 372 180 396 300 396S478 372 476 310C470 230 474 180 474 112Z",
          "#e8c890",
        ) +
        shaded(
          fill(
            "M138 268C200 252 260 274 330 262S440 258 468 266C486 330 480 392 300 392S110 372 138 268Z",
            OCHRE,
          ),
          spray(200, 280, 100, 40, "#efe3c8", 0.9) + spray(400, 380, 120, 50, "#8c4a1a", 0.8),
        ) +
        roots
          .map(([x, y, turn], k) =>
            placed(
              x,
              y,
              0.86,
              turn,
              patch(
                "M-12-38C-40-22-26 24 0 58 26 24 40-22 12-38Z",
                BLOOD,
                spray(0, 0, 40, 60, k % 2 === 0 ? RUST : SOOT, 0.95),
              ) + stroke("M-4-34-12-56M4-34 10-58", 7, COAL),
            ),
          )
          .join("") +
        limb(
          [
            [468, 268, 20],
            [462, 160, 18],
            [470, 36, 16],
          ],
          "#8a5a34",
        ) +
        climber.paint +
        placed(
          140,
          98,
          1,
          -3,
          shaded(
            fill("M-116-16C-60-34 60-34 118-14L112 16H-112Z", "#5a4a40"),
            spray(-30, -26, 90, 22, "#c8b8a4", 0.9),
          ),
        ) +
        placed(
          216,
          66,
          1,
          -16,
          shaded(
            fill("M-92-14C-50-30 50-28 96-12L90 14H-90Z", "#3a2c26"),
            spray(-20, -24, 70, 20, "#a8988a", 0.9),
          ),
        ),
    ) +
    fineLines(
      climber.lines +
        stroke(
          "M456 70H482M454 104H480M452 138H478M452 172H476M454 206H478M456 240H480",
          5,
          "#2a120a",
        ) +
        dots(
          tufts(5, 60, 146, 272, 316, 40, 0, 0).map(([x, y]) => [x, y]),
          3.6,
          "#f8e4a8",
        ) +
        dots(
          tufts(15, 22, 160, 276, 290, 34, 0, 0).map(([x, y]) => [x, y]),
          3.4,
          "#8c3a1a",
        ) +
        dots(
          tufts(25, 26, 10, 150, 100, 240, 0, 0).map(([x, y]) => [x, y]),
          5,
          "#8a5a3c",
        ) +
        dots(
          tufts(35, 18, 500, 140, 94, 250, 0, 0).map(([x, y]) => [x, y]),
          5,
          "#8a5a3c",
        ) +
        strokes(tufts(9, 40, 230, 112, 360, 4, 1, -14), 3, SOOT),
    )
  );
};

export const TECHS = {
  "Drying Food": { seed: 94, draw: meatRack },
  Preservative: { seed: 95, draw: saltedJoint },
  "Storage Pit": { seed: 96, draw: grainPit },
};
