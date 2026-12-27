import { ground } from "../background.mjs";
import { face, lined, painted, person } from "../figures.mjs";
import { tufts } from "../fur.mjs";
import {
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
  COAL,
  CREAM,
  HIDE,
  OCHRE,
  RED_OCHRE,
  RUST,
  SOOT,
  STRAW,
} from "../palette.mjs";
import { farHerd, patch, ripples } from "../patches.mjs";
import { around, limb, placed } from "../shapes.mjs";

const threePlayers = () => {
  const legsAt = (x, look) => [
    [
      [x + look * 66, 322],
      [x + look * 20, 378],
      [x - look * 12, 382],
    ],
    [
      [x + look * 58, 340],
      [x + look * 4, 386],
      [x - look * 30, 388],
    ],
  ];
  const hornBlower = person({
    size: 1.02,
    skin: "#3a1a10",
    light: "#a4562c",
    pelt: "#e0a848",
    hair: "bun",
    hip: [84, 316],
    chest: [82, 226],
    head: [94, 172],
    turn: -12,
    arms: [
      [
        [130, 214],
        [150, 178],
      ],
      [
        [118, 252],
        [160, 196],
      ],
    ],
    legs: legsAt(84, 1),
    skirt: 0.7,
  });
  const rattler = person({
    size: 1.02,
    isFront: true,
    skin: "#8c2a17",
    light: "#e08a50",
    pelt: CREAM,
    hair: "long",
    hip: [306, 318],
    chest: [306, 226],
    head: [306, 170],
    arms: [
      [
        [250, 276],
        [236, 252],
      ],
      [
        [368, 200],
        [386, 136],
      ],
    ],
    legs: [
      [
        [238, 336],
        [290, 380],
        [316, 384],
      ],
      [
        [374, 336],
        [322, 384],
        [296, 386],
      ],
    ],
    skirt: 0.7,
  });
  const scraper = person({
    size: 1.02,
    look: -1,
    skin: "#3a1a10",
    light: "#a4562c",
    pelt: "#e0a848",
    hair: "short",
    hip: [530, 316],
    chest: [526, 226],
    head: [514, 172],
    arms: [
      [
        [486, 262],
        [452, 278],
      ],
      [
        [500, 274],
        [474, 236],
      ],
    ],
    legs: legsAt(530, -1),
    skirt: 0.7,
  });
  const all = [hornBlower, rattler, scraper];
  const rattle = (x, y, turn) =>
    placed(
      x,
      y,
      1,
      turn,
      limb(
        [
          [0, 34, 11],
          [0, -10, 11],
        ],
        "#4a2414",
      ) + shaded(oval(0, -34, 28, 32, "#e8b040"), spray(-8, -44, 22, 20, "#fbe8a0", 0.9)),
    );
  return (
    spray(300, 210, 320, 200, "#f4d8a0", 0.75) +
    pigment(
      ground(394, "#5a2a18") +
        rattle(232, 236, -14) +
        rattle(390, 126, 18) +
        painted(all) +
        limb(
          [
            [120, 180, 12],
            [160, 182, 20],
            [204, 158, 34],
            [216, 96, 54],
            [190, 50, 66],
          ],
          "#17100c",
        ) +
        limb(
          [
            [120, 180, 7],
            [160, 182, 14],
            [204, 158, 27],
            [216, 98, 46],
            [192, 56, 56],
          ],
          CREAM,
        ) +
        oval(188, 46, 30, 17, "#17100c") +
        limb(
          [
            [410, 300, 22],
            [446, 276, 24],
            [486, 246, 20],
          ],
          CREAM,
        ) +
        limb(
          [
            [424, 218, 9],
            [474, 262, 10],
          ],
          "#8c2a17",
        ),
    ) +
    fineLines(
      lined(all) +
        stroke(
          "M416 284 428 304M426 278 438 298M436 271 448 291M446 264 458 284M456 257 468 277M466 250 478 270",
          4,
          "#4a2414",
        ) +
        stroke("M194 110 236 116M192 134 224 148", 4.4, "#8c2a17") +
        stroke("M198 82Q222 74 244 90M368 90Q390 74 414 82", 3.6, "#8c2a17") +
        dots(
          [
            [262, 40],
            [286, 58],
            [310, 36],
            [334, 56],
            [358, 38],
            [440, 60],
            [466, 82],
            [492, 58],
            [518, 84],
            [546, 62],
            [60, 70],
            [92, 50],
            [120, 76],
            [40, 104],
          ],
          6.4,
          "#8c2a17",
        ) +
        dots(
          [
            [274, 74],
            [322, 80],
            [452, 108],
            [506, 112],
            [76, 96],
          ],
          5,
          CREAM,
        ) +
        dots([[36, 130]], 5, CREAM),
    )
  );
};

const boneFlute = () => {
  const player = face({
    at: [196, 108],
    size: 2.1,
    isFront: true,
    turn: 8,
    skin: "#b8502a",
    light: "#f0a060",
    hair: "bun",
  });
  const pipe = [
    [210, 168, 32],
    [330, 260, 33],
    [480, 372, 42],
  ];
  const finger = (x, y, turn) =>
    placed(
      x,
      y,
      1,
      turn,
      limb(
        [
          [-6, 52, 24],
          [0, 14, 21],
          [4, -14, 17],
        ],
        RUST,
      ),
    );
  return (
    spray(270, 210, 320, 210, "#c98a4e", 0.8) +
    pigment(
      fill("M40 408C50 290 110 226 190 214 280 226 320 300 330 408Z", "#5a1f10") +
        player.paint +
        limb(
          [
            [92, 278, 62],
            [70, 360, 56],
            [200, 366, 44],
            [262, 280, 36],
          ],
          "#8c3418",
        ) +
        limb(
          [
            [286, 262, 60],
            [370, 372, 54],
            [396, 354, 42],
          ],
          "#8c3418",
        ) +
        shaded(limb(pipe, "#f0e4c8"), spray(360, 300, 200, 20, "#c89a5c", 0.6)) +
        oval(480, 372, 13, 17, "#5a3a20") +
        [
          [262, 208],
          [294, 232],
          [326, 257],
          [358, 281],
          [390, 305],
          [422, 329],
        ]
          .map(([x, y]) => oval(x, y, 8, 8, COAL))
          .join("") +
        finger(256, 234, 32) +
        finger(282, 254, 32) +
        finger(350, 306, 32) +
        finger(376, 325, 32),
    ) +
    fineLines(
      player.lines +
        dots(around(9, 196, 206, 74, 32, 0.2, 3), 6, CREAM) +
        stroke(
          "M508 336C540 306 508 276 540 246S520 190 552 160M478 316C508 286 474 254 506 224S486 168 518 138M448 288C476 258 442 228 472 198S454 146 484 116",
          7,
          OCHRE,
        ) +
        dots(
          [
            [546, 130],
            [512, 108],
            [478, 88],
            [566, 206],
          ],
          6,
          CREAM,
        ) +
        [
          [376, 74, 1],
          [440, 48, 0.7],
          [336, 40, 0.6],
        ]
          .map(([x, y, size]) =>
            placed(
              x,
              y,
              size,
              0,
              stroke("M-38-10C-24-24-10-14 0 0 10-14 24-24 38-10", 8, "#f0c890"),
            ),
          )
          .join(""),
    )
  );
};

const singersTogether = () => {
  const throwBack = ({ at, size, turn, look, skin, light, hair, mouth }) => {
    const singer = face({ at, size, turn, look, skin, light, hair });
    return {
      paint:
        singer.paint +
        placed(
          ...at,
          size,
          turn,
          fill("M34 11 7 16 11 29 31 30Z", mouth) + fill("M20 14 31 12 30 18 21 19Z", CREAM),
          look,
        ),
      lines: singer.lines.replace(/<path d="M17 23 27 21"[^>]*>/, ""),
    };
  };
  const robe = (outline, colour, light) => patch(outline, colour, light);
  const left = throwBack({
    at: [128, 224],
    size: 2.35,
    turn: -34,
    look: 1,
    skin: "#2a140c",
    light: "#8a4526",
    hair: "long",
    mouth: BLOOD,
  });
  const right = throwBack({
    at: [472, 224],
    size: 2.35,
    turn: 34,
    look: -1,
    skin: "#7c2c17",
    light: RUST,
    hair: "short",
    mouth: COAL,
  });
  const middle = face({
    at: [300, 244],
    size: 2.3,
    isFront: true,
    skin: OCHRE,
    light: STRAW,
    hair: "bun",
    mark: BLOOD,
  });
  const robes = [
    ["M-10 420C-6 330 50 296 116 300 180 306 214 350 224 420Z", CREAM, BONE],
    ["M610 420C606 330 550 296 484 300 420 306 386 350 376 420Z", CREAM, BONE],
    ["M176 420C190 346 240 320 300 320S410 346 424 420Z", RED_OCHRE, RUST],
  ];
  return (
    spray(300, 230, 320, 200, "#d8a878", 0.7) +
    hand(48, 60, 0.56, -10, BLOOD) +
    hand(552, 60, 0.56, 10, BLOOD) +
    farHerd([["stag", 120, 70, 0.22]], HIDE, 0.55) +
    pigment(
      ripples(
        [
          [148, 34, 12, 26],
          [180, 72, 9, 26],
          [216, 110, 6, 26],
        ],
        11,
        BLOOD,
      ) +
        left.paint +
        right.paint +
        robes
          .map(([outline, colour, light]) =>
            robe(outline, colour, spray(300, 330, 330, 30, light, 0.6)),
          )
          .join("") +
        middle.paint +
        oval(300, 300, 25, 29, COAL) +
        fill("M282 280H318L313 291H287Z", CHALK) +
        oval(300, 318, 14, 8, BLOOD),
    ) +
    fineLines(
      left.lines +
        right.lines +
        middle.lines.replace("M-7 22Q0 25 7 22", "") +
        strokes(tufts(3, 34, 10, 330, 170, 70, 0, 20), 4, SOOT) +
        strokes(tufts(13, 34, 420, 330, 170, 70, 0, 20), 4, SOOT) +
        strokes(tufts(23, 22, 220, 370, 160, 40, 0, 16), 3.4, SOOT) +
        dots(around(9, 300, 340, 66, 26, 0.2, 3), 7, CREAM) +
        dots(
          Array.from({ length: 13 }, (unused, k) => [156 + k * 24, 140 - (k % 2) * 8]).filter(
            ([x]) => x < 236 || x > 366,
          ),
          4.4,
          SOOT,
        ),
    )
  );
};

export const TECHS = {
  Music: { seed: 109, draw: threePlayers },
  Flute: { seed: 110, draw: boneFlute },
  Singing: { seed: 111, draw: singersTogether },
};
