import { person } from "../figures.mjs";
import { tufts } from "../fur.mjs";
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
  fineLines,
} from "../paint.mjs";
import { limb, limbs, within, placed } from "../shapes.mjs";
import { rimmed } from "../small_parts.mjs";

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
  const skin = "#f0c080";
  const spiral = (x, y, size, turn) =>
    placed(
      x,
      y,
      size,
      turn,
      stroke("M0 0C6-8 16 0 10 10 0 20-16 10-14-4-10-24 16-26 26-8 34 14 14 36-8 32", 7, "#b02a16"),
    );
  return (
    spray(380, 220, 260, 200, "#f8d8a0", 0.75) +
    pigment(
      shaded(
        fill(
          "M262 344C340 324 520 324 590 346L578 392C480 404 340 404 270 392Z",
          "#f4e4c0",
          `stroke="#5a1c0e" stroke-width="6"`,
        ),
        spray(430, 396, 170, 26, "#a8703c", 0.8),
      ) +
        [
          [
            [470, 318, 34],
            [430, 266, 30],
            [404, 304, 22],
          ],
          [
            [540, 306, 54],
            [500, 314, 64],
            [456, 318, 54],
          ],
          [
            [466, 326, 36],
            [406, 294, 31],
            [370, 262, 22],
          ],
          [
            [506, 300, 22],
            [476, 276, 18],
            [470, 246, 14],
          ],
        ]
          .map((points) => rimmed(points, skin, "#5a1c0e", 7))
          .join("") +
        `<g opacity=".5">${oval(384, 206, 58, 34, "#c2301c") + oval(424, 172, 34, 20, "#c2301c") + oval(352, 336, 60, 14, "#c2301c")}</g>` +
        shaded(
          fill(
            "M316 166C342 174 374 190 392 224 404 250 400 280 392 330H344C342 270 336 220 304 186Z",
            "#c2301c",
          ),
          spray(364, 230, 40, 60, "#f07040", 0.7),
        ) +
        rimmed(
          [
            [406, 306, 25],
            [384, 304, 20],
            [370, 292, 14],
          ],
          "#e8482c",
          "#3a0c06",
          8,
        ) +
        rimmed(
          [
            [374, 264, 25],
            [354, 246, 22],
            [348, 222, 15],
          ],
          "#e8482c",
          "#3a0c06",
          8,
        ) +
        shaded(
          oval(552, 276, 42, 43, skin, `stroke="#5a1c0e" stroke-width="4"`),
          spray(536, 266, 30, 26, "#fff0cc", 0.8),
        ) +
        fill(
          "M552 232C582 230 602 252 596 286 590 300 580 294 582 274 578 252 564 244 540 246Z",
          COAL,
        ) +
        priestess.paint +
        spiral(420, 80, 1.3, 0) +
        spiral(504, 120, 1, 40) +
        spiral(336, 60, 0.9, 80) +
        spiral(560, 52, 0.8, 10),
    ) +
    fineLines(
      priestess.lines +
        stroke("M526 276Q534 282 542 276M532 298Q540 292 548 298", 4, COAL) +
        dots(tufts(8, 40, 300, 180, 120, 150, 0, 0), 4, "#c2301c") +
        stroke("M290 372H350M380 380H460M490 372H560", 4, "#a8703c"),
    )
  );
};

const hatchedLump = () => {
  const lump =
    "M84 214 124 122 226 104 318 62 448 78 520 142 506 246 430 262 368 306 222 316 128 288Z";
  return (
    spray(300, 190, 320, 200, "#fbecc0", 0.6) +
    hand(50, 60, 0.6, -10, "#b02a16") +
    hand(552, 60, 0.6, 10, "#b02a16") +
    pigment(
      shaded(
        fill("M60 330C200 306 420 306 548 330L560 372C420 402 180 402 48 372Z", "#5a4a44"),
        spray(300, 324, 240, 18, "#c8b8a8", 0.9),
      ) +
        `<g opacity=".9">${oval(210, 344, 130, 16, "#c2301c")}</g>` +
        shaded(
          fill(lump, "#a42c14", `stroke="#3a0c06" stroke-width="10"`),
          spray(230, 120, 170, 60, "#e8703c", 0.9) + spray(430, 270, 130, 70, "#4a0f08", 0.85),
        ) +
        within(
          fill(lump, COAL),
          Array.from(
            { length: 7 },
            (unused, k) =>
              limb(
                [
                  [120 + k * 56, 262, 9],
                  [192 + k * 56, 124, 9],
                ],
                "#fbdca0",
              ) +
              limb(
                [
                  [120 + k * 56, 124, 9],
                  [192 + k * 56, 262, 9],
                ],
                "#fbdca0",
              ),
          ).join("") +
            limbs(
              [
                [
                  [110, 124, 11],
                  [510, 120, 11],
                ],
                [
                  [110, 193, 10],
                  [510, 191, 10],
                ],
                [
                  [110, 264, 11],
                  [510, 260, 11],
                ],
              ],
              "#fbdca0",
            ),
        ) +
        [
          [620, 252, 566, 286, 512, 316],
          [630, 292, 580, 318, 524, 340],
          [640, 334, 588, 350, 534, 364],
        ]
          .map(
            ([ax, ay, bx, by, cx, cy]) =>
              rimmed(
                [
                  [ax, ay, 38],
                  [bx, by, 30],
                  [cx, cy, 22],
                ],
                "#6a2c18",
              ) +
              limb(
                [
                  [bx - 14, by + 6, 28],
                  [cx, cy, 22],
                ],
                "#d8401c",
              ),
          )
          .join(""),
    ) +
    fineLines(
      stroke(
        "M124 122 160 150M226 104 236 126M318 62 330 120M448 78 430 118M222 316 232 268M368 306 352 268",
        5,
        "#4a0f08",
      ) +
        dots(tufts(3, 46, 60, 326, 420, 50, 0, 0), 4, "#c2301c") +
        stroke("M118 350C180 342 240 340 320 344M150 362C220 356 280 356 340 358", 4, "#f07848"),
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
          spray(300, 350, 230, 130, "#fbe8b0", 0.95) + spray(300, 150, 260, 40, "#7a3a1c", 0.8),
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
            "#d8281c",
          ),
          spray(180, 74, 140, 22, "#ff8a60", 0.9) + spray(430, 74, 140, 22, "#ff8a60", 0.9),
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
            placed(x, y, size, 0, fill("M-20 10-14-10 6-14 20 0 14 12Z", "#c2281a")),
          )
          .join(""),
    ) +
    fineLines(
      left.lines +
        right.lines +
        stroke(
          "M40 108 70 92M110 84 150 78M190 92 230 78M280 76 320 88M360 78 400 70M450 90 490 80M530 100 560 108",
          5,
          "#ffb090",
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
          "#c2281a",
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
