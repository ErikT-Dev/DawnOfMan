import { openHand, person } from "../figures.mjs";
import { tufts } from "../fur.mjs";
import { dots, fill, fineLines, hand, oval, pigment, shaded, spray, stroke } from "../paint.mjs";
import {
  BLOOD,
  CLAY,
  COAL,
  CREAM,
  EARTH,
  HIDE,
  OCHRE,
  RED_OCHRE,
  RUST,
  SOOT,
  STRAW,
} from "../palette.mjs";
import { bulk, farHerd, patch } from "../patches.mjs";
import { limb, limbs, placed, within } from "../shapes.mjs";

const reddenedFeet = () => {
  const priestess = person({
    size: 1.06,
    skin: "#2a120a",
    light: "#a4562c",
    pelt: "#f0dcb0",
    hair: "long",
    look: 1,
    hip: [136, 280],
    chest: [170, 184],
    head: [212, 122],
    arms: [
      [
        [252, 194],
        [306, 146],
      ],
      [
        [240, 218],
        [318, 168],
      ],
    ],
    legs: [
      [
        [212, 330],
        [150, 380],
        [180, 390],
      ],
      [
        [190, 346],
        [104, 384],
        [74, 388],
      ],
    ],
    skirt: 0.95,
  });
  const spiral = (x, y, size, turn) =>
    placed(
      x,
      y,
      size,
      turn,
      stroke("M0 0C6-8 16 0 10 10 0 20-16 10-14-4-10-24 16-26 26-8 34 14 14 36-8 32", 7, RED_OCHRE),
    );
  const far = [
    [
      [470, 316, 40],
      [424, 262, 34],
      [398, 300, 26],
    ],
    [
      [510, 298, 24],
      [476, 268, 20],
      [462, 236, 15],
    ],
  ];
  const near = [
    [
      [546, 304, 60],
      [500, 314, 70],
      [456, 322, 60],
    ],
    [
      [466, 328, 42],
      [406, 290, 35],
      [368, 256, 25],
    ],
    [
      [524, 306, 26],
      [500, 336, 22],
      [466, 338, 16],
    ],
  ];
  return (
    spray(380, 220, 260, 200, "#e8b880", 0.7) +
    hand(48, 60, 0.56, -10, BLOOD) +
    farHerd([["stag", 98, 92, 0.22]]) +
    pigment(
      patch(
        "M254 346C340 326 520 326 600 348L588 398C480 410 340 410 262 398Z",
        HIDE,
        spray(430, 334, 180, 18, CLAY, 0.9) + spray(430, 404, 180, 26, SOOT, 0.85),
      ) +
        `<g opacity=".45">${oval(384, 206, 62, 36, RUST) + oval(430, 170, 36, 22, RUST)}</g>` +
        bulk(far, CLAY, { light: OCHRE, shade: HIDE }) +
        patch(
          "M314 166C342 172 376 188 394 222 406 250 402 280 392 332H340C344 270 336 220 302 188Z",
          RED_OCHRE,
          spray(368, 230, 34, 80, RUST, 0.8),
        ) +
        bulk(near, STRAW, { light: CREAM, shade: CLAY }) +
        limbs(
          [
            [
              [402, 300, 28],
              [382, 304, 23],
              [366, 292, 16],
            ],
            [
              [370, 258, 28],
              [352, 240, 24],
              [346, 218, 17],
            ],
          ],
          BLOOD,
        ) +
        shaded(
          oval(554, 276, 44, 45, STRAW),
          spray(534, 266, 34, 30, CREAM, 0.9) + spray(560, 320, 50, 20, CLAY, 0.8),
        ) +
        fill(
          "M552 230C584 228 606 252 600 288 592 304 580 296 584 276 578 254 564 244 538 246Z",
          COAL,
        ) +
        priestess.paint +
        spiral(430, 80, 1.3, 0) +
        spiral(514, 120, 1, 40) +
        spiral(346, 60, 0.9, 80) +
        spiral(566, 52, 0.8, 10),
    ) +
    fineLines(
      priestess.lines +
        stroke("M524 276Q532 284 542 276M530 300Q538 294 546 300", 4, COAL) +
        dots(tufts(8, 44, 300, 170, 120, 160, 0, 0), 4, RED_OCHRE) +
        stroke("M290 374H350M390 382H460M490 374H570", 4, SOOT) +
        dots(
          [
            [30, 330],
            [44, 346],
            [30, 362],
            [44, 378],
          ],
          4.6,
          BLOOD,
        ),
    )
  );
};

const hatchedLump = () => {
  const lump =
    "M84 150L170 70 262 44 400 40 482 78 530 140 520 226 466 286 330 304 190 300 110 262 74 206Z";
  const reaching = openHand({
    at: [566, 322],
    size: 0.72,
    turn: -84,
    skin: COAL,
    light: EARTH,
    long: 160,
  });
  const diamonds = Array.from(
    { length: 9 },
    (unused, k) =>
      `M${116 + k * 44} 150L${164 + k * 44} 250M${164 + k * 44} 150L${116 + k * 44} 250`,
  ).join("");
  return (
    spray(300, 200, 330, 190, "#f8e4a8", 0.6) +
    hand(50, 56, 0.58, -10, BLOOD) +
    farHerd([
      ["bison", 540, 60, 0.46, -1],
      ["bison", 566, 110, 0.36, -1],
    ]) +
    pigment(
      patch(
        "M20 330C120 304 430 302 560 326 590 352 580 392 540 402 400 416 150 416 44 400 14 384 4 352 20 330Z",
        SOOT,
        spray(280, 316, 270, 22, CLAY, 0.75),
      ) +
        limb(
          [
            [90, 352, 26],
            [210, 344, 34],
            [340, 350, 26],
            [420, 344, 10],
          ],
          RED_OCHRE,
        ) +
        patch(
          lump,
          RED_OCHRE,
          fill("M70 150L170 60 262 34 400 30 490 70 540 144 400 134 230 138Z", RUST) +
            spray(300, 310, 240, 70, SOOT, 0.85) +
            spray(500, 200, 60, 110, BLOOD, 0.8),
        ) +
        reaching.paint +
        limbs(
          [
            [
              [470, 278, 14],
              [456, 272, 13],
            ],
            [
              [456, 304, 15],
              [442, 302, 14],
            ],
            [
              [458, 328, 15],
              [444, 330, 14],
            ],
            [
              [478, 352, 14],
              [466, 358, 13],
            ],
          ],
          RUST,
        ),
    ) +
    fineLines(
      reaching.lines +
        within(
          fill(lump, COAL),
          stroke(
            `${diamonds}M80 148C220 138 400 138 520 148M80 252C220 264 400 264 520 250M80 200C220 202 400 202 530 198`,
            8,
            CREAM,
          ),
        ) +
        stroke(
          "M230 72 214 104M300 62 304 98M380 66 396 98M176 100 160 122M450 92 466 116",
          5,
          BLOOD,
        ) +
        dots(tufts(8, 40, 60, 326, 380, 50, 0, 0), 4, RUST),
    )
  );
};

const redSeam = () => {
  const reaching = (x, look, colour, hipY = 312) =>
    person({
      size: 0.84,
      skin: colour,
      light: "#c2502c",
      pelt: "#f0dcb0",
      hair: "short",
      look,
      hip: [x, hipY],
      chest: [x + look * 6, hipY - 76],
      head: [x + look * 14, hipY - 128],
      arms: [
        [
          [x + look * 44, hipY - 106],
          [x + look * 54, hipY - 164],
        ],
        [
          [x + look * 36, hipY - 122],
          [x + look * 84, hipY - 150],
        ],
      ],
      legs: [
        [
          [x - look * 26, hipY + 40],
          [x - look * 38, hipY + 80],
          [x - look * 16, hipY + 86],
        ],
        [
          [x + look * 26, hipY + 38],
          [x + look * 24, hipY + 80],
          [x + look * 48, hipY + 86],
        ],
      ],
    });
  const left = reaching(154, 1, "#2a0f0a");
  const right = reaching(452, -1, "#2a0f0a");
  const pick = (x, y, look) =>
    placed(
      x,
      y,
      1,
      0,
      limb(
        [
          [-14, 34, 10],
          [16, -28, 10],
        ],
        "#7a3a1c",
      ) +
        limb(
          [
            [-14, -30, 7],
            [14, -30, 18],
            [44, -8, 5],
          ],
          "#f4ead4",
        ),
      look,
    );
  return (
    pigment(
      fill(
        "M-10-10H610V420H564C570 330 556 230 500 172 400 126 200 126 100 172 44 230 30 330 36 420H-10Z",
        "#3a1812",
      ) +
        shaded(
          fill(
            "M36 420C30 330 44 230 100 172 200 126 400 126 500 172 556 230 570 330 564 420Z",
            "#d89a48",
          ),
          spray(300, 350, 230, 130, "#efe3c8", 0.95) + spray(300, 150, 260, 40, "#7a3a1c", 0.8),
        ) +
        shaded(
          limb(
            [
              [-20, 128, 44],
              [90, 96, 56],
              [200, 84, 50],
              [310, 92, 66],
              [420, 78, 54],
              [520, 98, 58],
              [620, 134, 44],
            ],
            "#a4341a",
          ),
          spray(180, 74, 140, 22, "#c2562f", 0.9) + spray(430, 74, 140, 22, "#c2562f", 0.9),
        ) +
        limbs(
          [
            [
              [282, 398, 12],
              [290, 120, 11],
            ],
            [
              [336, 398, 12],
              [330, 120, 11],
            ],
            ...[150, 190, 230, 270, 310, 350].map((y) => [
              [284, y, 9],
              [336, y, 9],
            ]),
          ],
          "#6a2c14",
        ) +
        left.paint +
        right.paint +
        pick(222, 150, 1) +
        pick(382, 150, -1) +
        [
          [230, 384, 1.1],
          [256, 392, 0.8],
          [374, 388, 1],
          [90, 392, 0.8],
          [404, 394, 0.7],
        ]
          .map(([x, y, size]) =>
            placed(x, y, size, 0, fill("M-20 10-14-10 6-14 20 0 14 12Z", "#a4341a")),
          )
          .join(""),
    ) +
    fineLines(
      left.lines +
        right.lines +
        stroke(
          "M40 108 70 92M110 84 150 78M190 92 230 78M280 76 320 88M360 78 400 70M450 90 490 80M530 100 560 108",
          5,
          "#e8c27a",
        ) +
        dots(
          [
            [240, 178],
            [252, 196],
            [262, 172],
            [350, 176],
            [360, 196],
            [372, 178],
          ],
          6,
          "#a4341a",
        ) +
        stroke("M30 30C120 18 200 40 300 26S500 18 576 34", 5, "#7a3a28"),
    )
  );
};

export const TECHS = {
  "Colour in Rites": { seed: 151, draw: reddenedFeet },
  Ochre: { seed: 152, draw: hatchedLump },
  "Hematite Mine": { seed: 153, draw: redSeam },
};
