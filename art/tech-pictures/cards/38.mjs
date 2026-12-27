import { ground } from "../background.mjs";
import { face, person, painted, lined } from "../figures.mjs";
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
  fineLines,
} from "../paint.mjs";
import { limb, placed, around } from "../shapes.mjs";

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
          [-6, 52, 32],
          [0, 14, 28],
          [4, -14, 24],
        ],
        "#1c0a06",
      ) +
        limb(
          [
            [-6, 52, 24],
            [0, 14, 21],
            [4, -14, 17],
          ],
          "#c8602e",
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
        limb(
          pipe.map(([x, y, width]) => [x, y, width + 10]),
          "#1c0a06",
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
          "#e8b040",
        ) +
        dots(
          [
            [546, 130],
            [512, 108],
            [478, 88],
            [566, 206],
          ],
          6,
          "#7ab8c8",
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
  const mouth =
    fill("M40 6 6 15 12 27 36 32Z", "#3a0a06") + fill("M22 12 34 9 32 16 23 17Z", CREAM);
  const left = face({
    at: [104, 236],
    size: 2.1,
    turn: -24,
    skin: "#8c2a17",
    light: "#e08a50",
    hair: "long",
  });
  const right = face({
    at: [496, 236],
    size: 2.1,
    turn: 24,
    look: -1,
    skin: "#8c2a17",
    light: "#e08a50",
    hair: "short",
  });
  const middle = face({
    at: [300, 230],
    size: 2.6,
    isFront: true,
    skin: "#d8843f",
    light: "#f8c888",
    hair: "bun",
  });
  const wolf = fill(
    "M-34 30C-32 4-16-6-8-22L-2-44 6-34 16-48 8-22C14-4 14 14 12 30ZM-34 28-50 20-46 32Z",
    "#6a5a50",
  );
  const wave = (y, width, colour) =>
    stroke(
      `M${300 - width} ${y}Q${300 - width * 0.75} ${y - 26} ${300 - width * 0.5} ${y}T300 ${y}T${300 + width * 0.5} ${y}T${300 + width} ${y}`,
      8,
      colour,
    );
  return (
    spray(300, 230, 320, 200, "#e8b070", 0.75) +
    `<g opacity=".8">${fineLines(placed(64, 110, 1, 0, wolf) + stroke("M20 142C50 134 90 134 120 144", 5, "#6a5a50"))}</g>` +
    hand(548, 90, 0.56, 10, "#8c2a17") +
    pigment(
      fill(
        "M-10 408C0 330 60 300 120 306L220 408ZM610 408C600 330 540 300 480 306L380 408Z",
        "#5a1f10",
      ) +
        fill("M190 408C200 350 250 330 300 330S400 350 410 408Z", "#a4391e") +
        left.paint +
        right.paint +
        placed(104, 236, 2.1, -24, mouth) +
        placed(496, 236, 2.1, 24, mouth, -1) +
        middle.paint +
        oval(300, 288, 24, 27, "#3a0a06") +
        fill("M282 270H318L314 280H286Z", CREAM) +
        oval(300, 306, 13, 7, "#c8402a"),
    ) +
    fineLines(
      left.lines.replace(/<path d="M17 23 27 21"[^>]*>/, "") +
        right.lines.replace(/<path d="M17 23 27 21"[^>]*>/, "") +
        middle.lines.replace("M-7 22Q0 25 7 22", "") +
        wave(94, 150, "#8c2a17") +
        wave(62, 120, "#c98a2e") +
        wave(32, 90, "#8c2a17") +
        dots(around(9, 300, 346, 60, 22, 0.2, 3), 6, CREAM),
    )
  );
};

export const TECHS = {
  Music: { seed: 109, draw: threePlayers },
  Flute: { seed: 110, draw: boneFlute },
  Singing: { seed: 111, draw: singersTogether },
};
