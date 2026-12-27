import { ground } from "../background.mjs";
import { person } from "../figures.mjs";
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
import { limb, limbs, placed, around } from "../shapes.mjs";

const tumblingHatchets = () => {
  const hatchet = (x, y, size, turn) =>
    placed(
      x,
      y,
      size,
      turn,
      limb(
        [
          [0, 104, 30],
          [4, 0, 26],
          [0, -80, 28],
        ],
        COAL,
      ) +
        limb(
          [
            [0, 104, 20],
            [4, 0, 16],
            [0, -80, 18],
          ],
          "#e0a040",
        ) +
        shaded(
          fill(
            "M-40-78C-20-70 20-74 50-92 74-70 76-34 58-10 36-32 0-42-40-42Z",
            "#a8b4b4",
            `stroke="${COAL}" stroke-width="7"`,
          ),
          spray(54, -50, 24, 50, "#f4faf6", 0.95),
        ) +
        limbs(
          [
            [
              [-16, -78, 9],
              [18, -38, 9],
            ],
            [
              [18, -78, 9],
              [-16, -38, 9],
            ],
          ],
          "#c2401c",
        ) +
        limbs(
          [
            [
              [0, 100, 7],
              [-26, 128, 17],
              [-40, 154, 5],
            ],
            [
              [0, 100, 7],
              [2, 134, 17],
              [-4, 162, 5],
            ],
          ],
          "#d8582c",
        ),
    );
  return (
    spray(260, 200, 320, 200, "#d89858", 0.65) +
    pigment(
      ground(394, "#17100c") +
        shaded(
          fill("M506 60 526 40H566L586 60 582 396H510Z", "#7a3a1c"),
          spray(520, 200, 26, 190, "#d88a48", 0.8),
        ) +
        oval(546, 132, 34, 40, CREAM) +
        oval(546, 132, 22, 27, "#b8301a") +
        oval(546, 132, 9, 11, CREAM) +
        hatchet(84, 280, 0.86, -52) +
        hatchet(212, 130, 0.84, 24) +
        hatchet(410, 204, 0.84, 122),
    ) +
    fineLines(
      stroke("M96 196C108 176 122 158 142 142M300 60C324 60 348 68 370 82", 7, "#f4e4c0") +
        stroke("M70 178C84 154 100 134 124 116M306 34C336 34 366 44 392 62", 4, "#e8a050") +
        stroke("M528 230V300M546 220V330M562 240V290", 4, "#2a120a") +
        dots(
          [
            [198, 350],
            [226, 362],
            [254, 350],
            [282, 362],
            [310, 350],
          ],
          5,
          "#d8a04c",
        ),
    )
  );
};

const woodcutter = () => {
  const cutter = person({
    size: 0.98,
    skin: "#7a2614",
    light: "#d8784a",
    pelt: "#17100c",
    hair: "long",
    hip: [168, 244],
    chest: [180, 156],
    head: [200, 96],
    arms: [
      [
        [230, 196],
        [282, 190],
      ],
      [
        [222, 178],
        [262, 206],
      ],
    ],
    legs: [
      [
        [118, 306],
        [82, 368],
        [108, 382],
      ],
      [
        [226, 296],
        [214, 370],
        [250, 382],
      ],
    ],
  });
  return (
    spray(280, 200, 320, 200, "#f8e4a8", 0.6) +
    hand(50, 60, 0.58, -10, "#8c2a17") +
    pigment(
      ground(392, "#6a3414") +
        shaded(
          fill(
            "M398-10H560C552 80 548 130 550 190L548 236C552 290 566 350 590 398H372C398 350 408 300 408 262L496 224 404 186C410 120 408 60 398-10Z",
            "#4a1e10",
          ),
          spray(430, 90, 40, 120, "#a45a2c", 0.8) + spray(440, 340, 40, 70, "#a45a2c", 0.7),
        ) +
        fill("M404 186 498 224 408 262Z", "#fbe0a0") +
        limb(
          [
            [222, 214, 14],
            [300, 196, 15],
            [408, 176, 14],
          ],
          "#d88a2c",
        ) +
        shaded(
          fill(
            "M368 160 420 154C424 180 434 210 452 232 420 244 390 242 366 230 376 208 376 182 368 160Z",
            "#7e8c90",
            `stroke="${COAL}" stroke-width="7"`,
          ),
          spray(420, 230, 40, 20, "#f0f8f4", 0.9),
        ) +
        limbs(
          [
            [
              [376, 194, 9],
              [410, 160, 9],
            ],
            [
              [374, 164, 9],
              [412, 196, 9],
            ],
          ],
          CREAM,
        ) +
        cutter.paint +
        fill("M20 386 26 344H78L88 386Z", "#4a1e10") +
        oval(52, 344, 27, 9, "#fbe0a0"),
    ) +
    fineLines(
      cutter.lines +
        stroke(
          "M520 20C512 90 520 130 516 180M480 10C472 60 480 110 474 150M534 270C530 320 540 350 552 384M480 290C470 330 470 350 462 384M430 300 420 380",
          5,
          "#1c0a06",
        ) +
        stroke("M420 200 460 214M420 246 460 234", 4, "#a4622c") +
        [
          [346, 270, 20],
          [322, 300, -30],
          [360, 318, 60],
          [300, 266, 80],
          [336, 346, 10],
          [374, 286, -50],
        ]
          .map(([x, y, turn]) => placed(x, y, 1, turn, fill("M-13-5 10-8 14 5-9 8Z", "#a4441e")))
          .join("") +
        stroke("M270 60C320 70 350 96 368 130M286 38C340 50 376 74 392 100", 5, "#8c2a17"),
    )
  );
};

const ballClub = () => {
  const feather = (x, y, turn, colour) =>
    placed(
      x,
      y,
      1,
      turn,
      fill("M0 0C-15 20-15 62 0 92 15 62 15 20 0 0Z", colour) + stroke("M0-22V80", 4, COAL),
    );
  const handle = [
    [110, 372, 34],
    [214, 330, 38],
    [310, 256, 42],
    [372, 178, 44],
    [406, 118, 46],
  ];
  return (
    spray(300, 200, 310, 210, "#f0c088", 0.65) +
    pigment(
      shaded(
        oval(262, 206, 172, 168, "#f0e2c0", `stroke="#5a1c0e" stroke-width="13"`),
        spray(200, 130, 130, 100, "#fffaf0", 0.8) + spray(350, 320, 130, 90, "#a8703c", 0.8),
      ) +
        oval(262, 206, 118, 115, "none", `stroke="#b8301a" stroke-width="12"`) +
        limb(
          handle.map(([x, y, width]) => [x, y, width + 14]),
          "#f0e2c0",
        ) +
        oval(424, 106, 70, 68, "#f0e2c0") +
        [-100, -50, 0, 50, 100]
          .map((turn) =>
            placed(
              424,
              106,
              1,
              turn + 28,
              fill("M-14-54H14L0-98Z", "#f8f0dc", `stroke="#1c100c" stroke-width="7"`),
            ),
          )
          .join("") +
        limb(handle, "#1c100c") +
        shaded(oval(424, 106, 60, 58, "#1c100c"), spray(404, 84, 34, 30, "#a8886c", 0.9)) +
        limbs(
          [
            [
              [146, 340, 9],
              [160, 374, 9],
            ],
            [
              [164, 332, 9],
              [178, 366, 9],
            ],
            [
              [182, 324, 9],
              [196, 358, 9],
            ],
          ],
          "#d8402c",
        ) +
        feather(74, 270, 24, "#b8301a") +
        feather(102, 262, 4, "#f8f0dc") +
        feather(130, 262, -14, "#b8301a"),
    ) +
    fineLines(
      stroke(
        "M120 118 160 158 142 186 190 214 180 246M160 158 200 150 214 176M190 214 224 204",
        7,
        "#2a0f08",
      ) +
        stroke("M262 278 288 312M280 262 308 296M298 246 328 278", 5, "#e8b050") +
        dots(around(8, 424, 106, 30, 29), 5, "#e8b050") +
        [0, 1, 2, 3, 4]
          .map((k) =>
            placed(
              470 + k * 24,
              330,
              0.55,
              0,
              fill("M0 0C-13 20-13 62 0 92 13 62 13 20 0 0Z", k % 2 ? "#f4e8cc" : "#7a2414") +
                stroke("M0-16V80", 4, COAL),
            ),
          )
          .join(""),
    )
  );
};

export const TECHS = {
  Tomahawk: { seed: 136, draw: tumblingHatchets },
  Axe: { seed: 137, draw: woodcutter },
  Warclub: { seed: 138, draw: ballClub },
};
