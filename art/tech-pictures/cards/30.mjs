import { ground, stagAt, bison } from "../background.mjs";
import { face, person, painted, lined, turned } from "../figures.mjs";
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
  CREAM,
  strokes,
  fineLines,
} from "../paint.mjs";
import { line, limb, limbs, placed, around } from "../shapes.mjs";

const tuskGate = () => {
  const tusk = (side) =>
    limb(
      [
        [300 + side * 168, 404, 62],
        [300 + side * 190, 280, 58],
        [300 + side * 164, 150, 48],
        [300 + side * 96, 62, 34],
        [300 + side * -14, 24, 9],
      ],
      CREAM,
    );
  const youth = person({
    size: 1.06,
    skin: "#e0a03c",
    light: "#fbe0a0",
    mark: "#6a1c10",
    pelt: COAL,
    hair: "short",
    hip: [296, 266],
    chest: [302, 178],
    head: [320, 126],
    arms: [
      [
        [352, 212],
        [392, 192],
      ],
      [
        [258, 220],
        [232, 262],
      ],
    ],
    legs: [
      [
        [352, 306],
        [348, 372],
        [384, 382],
      ],
      [
        [268, 332],
        [226, 376],
        [256, 390],
      ],
    ],
    skirt: 0.55,
  });
  const elder = (side) =>
    person({
      size: 0.84,
      look: -side,
      skin: "#17100c",
      light: "#6a3a24",
      pelt: "#d8a878",
      hairColour: CREAM,
      hip: [300 + side * 246, 316],
      chest: [300 + side * 244, 246],
      head: [300 + side * 236, 206],
      arms: [
        [
          [300 + side * 210, 262],
          [300 + side * 186, 232],
        ],
        [
          [300 + side * 218, 276],
          [300 + side * 196, 250],
        ],
      ],
      legs: [
        [
          [300 + side * 236, 352],
          [300 + side * 244, 392],
          [300 + side * 222, 396],
        ],
        [
          [300 + side * 252, 352],
          [300 + side * 258, 394],
          [300 + side * 236, 398],
        ],
      ],
      skirt: 0.9,
    });
  const elders = [elder(-1), elder(1)];
  return (
    spray(300, 230, 170, 210, "#f0a050", 0.9) +
    hand(62, 70, 0.62, -10, "#e0a848") +
    hand(538, 70, 0.62, 10, "#e0a848") +
    pigment(
      ground(398, "#2a100a") +
        shaded(
          tusk(-1) + tusk(1),
          spray(120, 330, 80, 120, "#a87a4a", 0.6) + spray(480, 330, 80, 120, "#a87a4a", 0.6),
        ) +
        painted(elders) +
        youth.paint,
    ) +
    fineLines(
      lined(elders) +
        youth.lines +
        [-1, 1]
          .map((side) =>
            strokes(
              [
                [300 + side * 218, 300, -side * 52, -4],
                [300 + side * 218, 286, -side * 54, -2],
                [300 + side * 206, 176, -side * 50, 12],
                [300 + side * 200, 160, -side * 48, 16],
              ],
              6,
              "#8c2a17",
            ),
          )
          .join("") +
        dots(
          [
            [300, 80],
            [275, 72],
            [325, 72],
          ],
          5,
          "#e0a848",
        ) +
        strokes(tufts(4, 26, 254, 384, 90, 14, 14, 5), 3.4, COAL) +
        stroke("M282 40 276 68M300 38V76M318 40 324 68", 4, "#e0a848"),
    )
  );
};

const fiveFaces = () => {
  const front = (x, y, size, looks, extra) => {
    const drawn = face({ at: [x, y], size, isFront: true, mark: "none", ...looks });
    return { paint: drawn.paint, lines: drawn.lines + placed(x, y, size, 0, extra) };
  };
  const SIZE = 1.62;
  const faces = [
    front(
      300,
      74,
      SIZE,
      { skin: "#a4391e", light: "#e08a50", hair: "bun" },
      stroke("M-20 10H-6M6 10H20M-19 16H-7M7 16H19", 3.4, CREAM) + dots([[0, -8]], 3.6, CREAM),
    ),
    front(
      488,
      160,
      SIZE,
      { skin: "#d8963a", light: "#f8dc98", hair: "long" },
      stroke("M-10 8V22M10 8V22", 5, "#8c2a17") + stroke("M0-10V2", 4, "#8c2a17"),
    ),
    front(
      434,
      324,
      SIZE,
      { skin: "#17100c", light: "#5a3424", hair: "short", hairColour: "#8c2a17" },
      dots(
        [
          [-18, 12],
          [-12, 17],
          [-5, 20],
          [18, 12],
          [12, 17],
          [5, 20],
          [0, -8],
          [-9, -6],
          [9, -6],
        ],
        2.8,
        CREAM,
      ) + stroke("M-7 25Q0 28 7 25", 3, CREAM),
    ),
    front(
      166,
      324,
      SIZE,
      { skin: "#e8d0a8", light: "#fff4dc", hair: "short", eye: "#fffaf0" },
      fill("M-24-2H24V9H-24Z", "#8c2a17") +
        dots(
          [
            [-10, 3],
            [10, 3],
          ],
          3.6,
          CREAM,
        ),
    ),
    front(
      112,
      160,
      SIZE,
      { skin: "#6a2c18", light: "#b8602e", hair: "long" },
      stroke("M-20 14-14 8-8 14M8 14 14 8 20 14", 3.4, "#e8b04c") +
        stroke("M-10 28H10", 4, "#e8b04c"),
    ),
  ];
  const plume = (x, y, turn, colour) =>
    placed(
      x,
      y,
      1,
      turn,
      limb(
        [
          [0, 0, 7],
          [-3, -24, 15],
          [3, -50, 6],
        ],
        colour,
      ) + stroke("M0 0 1-44", 2.6, COAL),
    );
  return (
    spray(300, 214, 220, 160, "#d88a4a", 0.7) +
    hand(42, 60, 0.54, -10, "#a4391e") +
    hand(558, 60, 0.54, 10, "#a4391e") +
    pigment(
      oval(300, 214, 76, 72, "#8c2a17") +
        oval(300, 214, 58, 54, CREAM) +
        stroke(
          line(
            Array.from({ length: 28 }, (unused, k) => [
              300 + Math.cos(k * 0.5) * (4 + k * 1.45),
              216 + Math.sin(k * 0.5) * (4 + k * 1.35),
            ]),
          ),
          10,
          COAL,
        ) +
        plume(486, 92, 10, "#a4391e") +
        plume(500, 96, 34, "#17100c") +
        plume(166, 262, -24, "#d8963a") +
        plume(152, 268, -46, "#8c2a17") +
        painted(faces),
    ) +
    fineLines(
      lined(faces) +
        dots(around(20, 300, 214, 94, 88), 5, COAL) +
        dots(
          [
            [88, 254],
            [104, 262],
            [120, 262],
            [136, 254],
            [464, 254],
            [480, 262],
            [496, 262],
            [512, 254],
          ],
          6,
          "#a4391e",
        ) +
        dots(
          [
            [276, 142],
            [290, 148],
            [310, 148],
            [324, 142],
          ],
          5.5,
          "#d8963a",
        ),
    )
  );
};

const pouringRow = () => {
  const pourer = (x, skin, light, pelt, hair) =>
    turned(
      person({
        size: 1.02,
        look: 1,
        skin,
        light,
        pelt,
        hair,
        hip: [x, 296],
        chest: [x + 14, 214],
        head: [x + 38, 168],
        turn: 12,
        arms: [
          [
            [x + 50, 250],
            [x + 92, 232],
          ],
          [
            [x + 40, 264],
            [x + 92, 256],
          ],
        ],
        legs: [
          [
            [x + 54, 336],
            [x - 14, 376],
            [x - 40, 380],
          ],
          [
            [x + 48, 348],
            [x - 26, 382],
            [x - 54, 384],
          ],
        ],
        skirt: 0.7,
      }),
      0,
      58,
      0.85,
      0,
    );
  const xs = [62, 252, 442];
  const smaller = (art) => placed(0, 58, 0.85, 0, art);
  const people = [
    pourer(62, "#7a2614", "#d8784a", COAL, "long"),
    pourer(252, "#2a140c", "#8a4a2c", "#a4391e", "bun"),
    pourer(442, "#7a2614", "#d8784a", COAL, "short"),
  ];
  const horn = (x) =>
    limb(
      [
        [x + 74, 204, 7],
        [x + 90, 218, 19],
        [x + 110, 238, 29],
        [x + 121, 262, 36],
      ],
      CREAM,
    ) + oval(x + 122, 274, 18, 7, "#5a2414");
  const pour = (x) =>
    limb(
      [
        [x + 122, 278, 11],
        [x + 124, 320, 11],
        [x + 122, 372, 12],
      ],
      "#a42a16",
    );
  return (
    spray(300, 250, 330, 170, "#f4dca0", 0.8) +
    `<g opacity=".7">${fineLines(stagAt(70, 70, 0.26, "#8a5426") + stagAt(136, 78, 0.2, "#8a5426") + bison(230, 72, 0.55, "#8a5426", "#4a2414"))}</g>` +
    hand(330, 70, 0.56, 4, "#93301b") +
    pigment(
      ground(396, "#5a2a18") +
        smaller(xs.map((x) => oval(x + 122, 384, 30, 9, "#a42a16")).join("")) +
        painted(people) +
        smaller(
          xs.map(pour).join("") +
            xs.map(horn).join("") +
            limbs(
              xs.map((x) => [
                [x + 86, 240, 15],
                [x + 100, 238, 16],
                [x + 110, 246, 11],
              ]),
              "#4a1a0e",
            ),
        ) +
        fill("M510 316H594C592 350 576 366 552 366 528 366 512 350 510 316Z", COAL) +
        fill("M534 362H570L578 388H526Z", COAL) +
        oval(552, 316, 43, 10, "#e8862a"),
    ) +
    fineLines(
      lined(people) +
        smaller(
          xs
            .map((x) =>
              stroke(`M${x + 82} 222L${x + 96} 210M${x + 106} 262L${x + 134} 252`, 4.5, "#8c2a17"),
            )
            .join(""),
        ) +
        stroke(
          "M536 300C518 268 560 244 540 206S560 150 540 108M564 300C546 266 588 240 566 204S586 156 570 124",
          7,
          "#7a5a3c",
        ) +
        stroke("M522 334 534 344 546 334 558 344 570 334 582 344", 4, CREAM) +
        placed(
          442,
          82,
          1,
          32,
          stroke("M-46 0H46", 11, CREAM) +
            dots(
              [
                [-48, -7],
                [-48, 7],
                [48, -7],
                [48, 7],
              ],
              9,
              CREAM,
            ),
        ) +
        placed(
          442,
          82,
          1,
          -32,
          stroke("M-46 0H46", 11, CREAM) +
            dots(
              [
                [-48, -7],
                [-48, 7],
                [48, -7],
                [48, 7],
              ],
              9,
              CREAM,
            ),
        ),
    )
  );
};

export const TECHS = {
  "Passage Rites": { seed: 88, draw: tuskGate },
  "Culture Identity": { seed: 89, draw: fiveFaces },
  Rituals: { seed: 90, draw: pouringRow },
};
