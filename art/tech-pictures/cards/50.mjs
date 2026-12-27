import { ground } from "../background.mjs";
import { person } from "../figures.mjs";
import { stone } from "../fire_and_stones.mjs";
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
import { limb, limbs, placed } from "../shapes.mjs";

const whirlingSling = () => {
  const slinger = person({
    size: 0.94,
    skin: "#1c100c",
    light: "#8a4a28",
    pelt: "#e8b860",
    hair: "long",
    look: 1,
    hip: [290, 280],
    chest: [286, 200],
    head: [294, 142],
    arms: [
      [
        [232, 196],
        [196, 238],
      ],
      [
        [330, 158],
        [330, 98],
      ],
    ],
    legs: [
      [
        [240, 326],
        [206, 380],
        [232, 390],
      ],
      [
        [338, 320],
        [350, 380],
        [382, 390],
      ],
    ],
  });
  return (
    spray(310, 170, 280, 190, "#f8d49c", 0.8) +
    pigment(
      ground(398, "#4a1c10") +
        `<ellipse cx="322" cy="92" rx="236" ry="72" fill="none" stroke="#f8ecd0" stroke-width="11" stroke-dasharray="46 24" stroke-linecap="round"/>` +
        slinger.paint +
        limb(
          [
            [330, 92, 9],
            [240, 60, 8],
            [128, 58, 9],
          ],
          "#7a2414",
        ) +
        limb(
          [
            [330, 92, 8],
            [240, 78, 7],
            [128, 76, 8],
          ],
          "#7a2414",
        ) +
        fill("M146 40C110 32 84 46 80 68 88 94 116 98 146 92Z", "#7a2414") +
        oval(108, 64, 23, 21, "#f0f0e8", `stroke="${COAL}" stroke-width="6"`) +
        [
          [470, 374, 22],
          [512, 376, 20],
          [492, 344, 20],
          [550, 380, 16],
        ]
          .map(([x, y, r]) => stone(x, y, r, r * 0.86, "#5a5450", "#e8e4d8"))
          .join("") +
        fill("M196 246 172 252C164 284 172 312 192 316 214 312 220 284 214 256Z", "#c2401c"),
    ) +
    fineLines(
      slinger.lines +
        stroke("M500 230C530 236 552 244 574 256M486 250C510 256 528 262 546 272", 5, "#8c2a17") +
        dots([[588, 266]], 11, COAL) +
        stroke("M178 268H208M176 284H210", 4, CREAM) +
        dots(
          [
            [40, 330],
            [62, 344],
            [84, 330],
            [106, 344],
          ],
          5,
          "#8c2a17",
        ),
    )
  );
};

const leafDagger = () => {
  const dagger = (art) => placed(236, 200, 1, 14, art);
  const blade = "M0-206C38-150 58-70 48 0L30 44H-30L-48 0C-58-70-38-150 0-206Z";
  const scar = (x, y, dx, dy) => [x, y, dx, dy];
  return (
    spray(270, 200, 300, 210, "#c88a4c", 0.7) +
    hand(48, 330, 0.58, -10, "#c2562f") +
    pigment(
      dagger(
        shaded(
          fill(blade, "#5c7484", `stroke="${COAL}" stroke-width="9"`),
          spray(-24, -90, 34, 120, "#e8f4f8", 0.95) + spray(40, -40, 24, 110, "#22323c", 0.8),
        ) +
          limb(
            [
              [0, 36, 60],
              [0, 110, 48],
              [0, 176, 58],
            ],
            COAL,
          ) +
          limb(
            [
              [0, 40, 48],
              [0, 110, 37],
              [0, 174, 46],
            ],
            "#8c3418",
          ) +
          limbs(
            [48, 68, 88, 108, 128, 148].map((y) => [
              [-24, y + 5, 11],
              [24, y - 5, 11],
            ]),
            "#e8b050",
          ),
      ) +
        placed(
          456,
          214,
          1,
          -12,
          shaded(
            fill(
              "M-52-120C-20-132 20-132 52-120 58-40 40 60 0 142-40 60-58-40-52-120Z",
              "#a4501e",
              `stroke="${COAL}" stroke-width="8"`,
            ),
            spray(-20, -60, 30, 90, "#f0a860", 0.85),
          ) +
            limb(
              [
                [-50, -108, 17],
                [50, -108, 17],
              ],
              CREAM,
            ) +
            limb(
              [
                [-30, -122, 8],
                [-40, -170, 8],
                [30, -186, 8],
                [30, -122, 8],
              ],
              CREAM,
            ),
        ),
    ) +
    fineLines(
      dagger(
        strokes(
          [-150, -120, -90, -60, -30, 0].flatMap((y, k) => [
            scar(-(20 + Math.min(k, 3) * 7), y - 6, 15 + k * 2, 13),
            scar(20 + Math.min(k, 3) * 7, y - 6, -(15 + k * 2), 13),
          ]),
          4,
          "#e8f4f8",
        ) + stroke("M0-190C-6-130 6-70-2 24", 4, "#22323c"),
      ) +
        placed(
          456,
          214,
          1,
          -12,
          stroke("M-44-84C-46-20-26 50 0 112 26 50 46-20 44-84", 4.6, CREAM).replace(
            "/>",
            ` stroke-dasharray="11 9"/>`,
          ) + stroke("M-22-60 0-40 22-60M-20-30 0-10 20-30M-16 0 0 20 16 0", 6, "#2a0f08"),
        ) +
        stroke(
          "M330 356C350 340 366 372 386 358M402 352C424 338 440 370 462 354M340 384C360 370 376 396 396 384",
          7,
          "#d8b070",
        ),
    )
  );
};

const fiveBlades = () => {
  const blade = (x, y, long, k) =>
    placed(
      x,
      y,
      1,
      k * 1.6 - 3,
      shaded(
        fill(
          `M-22 ${-long}C-8 ${-long - 16} 10 ${-long - 14} 20 ${-long + 6}L24 ${long * 0.5}C22 ${long * 0.8} 10 ${long} 0 ${long + 10}-12 ${long}-24 ${long * 0.7}-25 ${long * 0.4}Z`,
          "#dcd8c8",
          `stroke="${COAL}" stroke-width="8"`,
        ),
        spray(16, 0, 18, long * 1.1, "#5c6c74", 0.95),
      ) + stroke(`M-4 ${-long + 8}C2 ${-long * 0.3}-6 ${long * 0.4}-2 ${long - 8}`, 5, "#4a565c"),
    );
  const core = "M440 124 482 92 556 96 588 132 576 236 540 326 510 340 474 322 450 232Z";
  return (
    spray(210, 210, 250, 190, "#e0963c", 0.75) +
    spray(520, 220, 120, 160, "#e0963c", 0.6) +
    pigment(
      [150, 164, 158, 166, 150].map((long, k) => blade(56 + k * 78, 206, long, k)).join("") +
        shaded(
          fill(core, "#4c5a62", `stroke="${COAL}" stroke-width="9"`),
          spray(480, 190, 30, 130, "#c8d8dc", 0.9) + spray(568, 220, 30, 120, "#1c282e", 0.9),
        ) +
        fill(
          "M440 124 482 92 556 96 588 132 516 146Z",
          "#a8b8bc",
          `stroke="${COAL}" stroke-width="6"`,
        ) +
        limb(
          [
            [592, 6, 27],
            [552, 60, 20],
            [524, 112, 7],
          ],
          "#1c0a06",
        ) +
        limb(
          [
            [592, 6, 17],
            [552, 60, 12],
            [528, 104, 4],
          ],
          CREAM,
        ),
    ) +
    fineLines(
      stroke("M468 142 484 300M494 148 508 328M522 148 522 326M550 142 536 310", 5, "#e8f0f0") +
        stroke("M488 70 472 52M508 62 502 40", 6, "#fbe4a4") +
        dots(
          [56, 134, 212, 290, 368].map((x) => [x, 394]),
          5,
          "#f0c060",
        ),
    )
  );
};

export const TECHS = {
  Sling: { seed: 145, draw: whirlingSling },
  "Stone Knife": { seed: 146, draw: leafDagger },
  "Stone Blade": { seed: 147, draw: fiveBlades },
};
