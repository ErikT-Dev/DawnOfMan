import { aurochs, stagAt, bison } from "../background.mjs";
import {
  stroke,
  fill,
  spray,
  oval,
  dots,
  pigment,
  COAL,
  CREAM,
  strokes,
  fineLines,
} from "../paint.mjs";
import { within, placed } from "../shapes.mjs";
import { rimmed, rimmedLimbs, inked, posed, RUNNING } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";

const carriedHut = () => {
  const bearer = (x, y, skin, pelt, size = 1.45) =>
    posed({
      at: [x, y],
      size,
      ...RUNNING,
      skin,
      pelt,
      arms: [
        [
          [-8, -42],
          [-2, -62],
        ],
        [
          [20, -40],
          [14, -64],
        ],
      ],
    });
  return (
    spray(290, 180, 320, 220, "#d8a050", 0.75) +
    pigment(
      `<g opacity=".65">${fill("M-10 380C120 330 260 340 380 300S560 260 612 240V420H-10Z", "#a4562c")}</g>` +
        placed(
          296,
          170,
          1,
          -12,
          rimmedLimbs(
            [
              [
                [-280, 40, 13],
                [280, 40, 13],
              ],
            ],
            "#8c4a1c",
            COAL,
            7,
          ) +
            rimmedLimbs(
              [
                [
                  [-20, -150, 9],
                  [26, -112, 9],
                ],
                [
                  [24, -150, 9],
                  [-20, -112, 9],
                ],
              ],
              "#8c4a1c",
              COAL,
              6,
            ) +
            inked(
              "M0-130C70-110 128-50 140 32H-140C-128-50-70-110 0-130Z",
              "#f0dcb0",
              spray(80, -30, 60, 90, "#b8703c", 0.8),
              9,
            ) +
            inked("M-6-60C34-50 40 0 40 32H-44C-46-10-36-50-6-60Z", "#3a140a", "", 6) +
            stroke("M-104-28C-80-40-76-20-62-36M66-48C84-40 96-52 112-26", 9, "#a4341a"),
        ) +
        bearer(82, 312, "#8c2a17", "#f0c040") +
        bearer(210, 300, "#17100c", "#e8dcc0") +
        bearer(388, 262, "#8c2a17", "#e8dcc0") +
        bearer(516, 232, "#17100c", "#f0c040"),
    ) +
    fineLines(
      stroke(
        "M20 372C10 360 26 350 34 358M50 384C42 374 58 364 64 374M130 372C122 362 138 352 144 362M250 392C236 384 220 396 206 388",
        6,
        CREAM,
      ) +
        placed(
          296,
          170,
          1,
          -12,
          stroke(
            "M-128 0C-110-6-100 4-84-4M88-4C104 4 114-6 130 0M-60-98C-40-88 30-88 62-96",
            5,
            "#a4341a",
          ),
        ),
    )
  );
};

const paintedTent = () => {
  const skin = "M300 74C370 170 470 270 552 356H48C130 270 230 170 300 74Z";
  return (
    spray(300, 250, 320, 190, "#fbecc0", 0.7) +
    pigment(
      rimmedLimbs(
        [
          [
            [330, 90, 11],
            [250, 6, 9],
          ],
          [
            [300, 90, 11],
            [288, -4, 9],
          ],
          [
            [290, 90, 11],
            [326, 0, 9],
          ],
          [
            [270, 94, 11],
            [364, 16, 9],
          ],
        ],
        "#8c4a1c",
        COAL,
        6,
      ) +
        inked(
          skin,
          "#f4e8cc",
          spray(200, 280, 110, 130, "#fffaf0", 0.8) + spray(480, 330, 90, 160, "#b8855c", 0.8),
          10,
        ) +
        within(
          fill(skin, "#000"),
          fill("M200 60H400V142H200Z", "#1f6a70") + stroke("M60 338H540", 28, "#1f6a70"),
        ) +
        inked("M300 170 350 356H254Z", "#17100c", "", 6) +
        inked("M300 170C326 220 372 270 412 340L352 356Z", "#f0b878", "", 7) +
        rimmedLimbs(
          [
            [
              [50, 356, 8],
              [30, 384, 7],
            ],
            [
              [550, 356, 8],
              [570, 384, 7],
            ],
          ],
          "#8c4a1c",
          COAL,
          5,
        ) +
        oval(300, 340, 18, 12, "#e8842c"),
    ) +
    fineLines(
      bison(176, 280, 1, "#a4341a", "#5a1c0c") +
        stagAt(448, 280, 0.27, "#a4341a", -1) +
        aurochs(240, 200, 0.72, "#17100c") +
        stroke(
          "M250 140 262 122 274 140 286 122 298 140 310 122 322 140 334 122 346 140",
          6,
          "#f4e8cc",
        ) +
        stroke(
          "M80 346 92 330 104 346 116 330 128 346 140 330 152 346 164 330 176 346 188 330 200 346 212 330 224 346 236 330M424 346 436 330 448 346 460 330 472 346 484 330 496 346 508 330 520 346",
          5,
          "#f4e8cc",
        ) +
        stroke("M20 388C140 380 260 394 360 386S520 390 584 382", 6, "#5a2814"),
    )
  );
};

const roundSkinBoat = () => {
  const paddler = inPose("sitting", {
    at: [296, 206],
    size: 0.86,
    look: 1,
    skin: "#8c2a17",
    pelt: "#e0a030",
    hair: "short",
    arms: [
      [
        [52, -44],
        [92, -70],
      ],
      [
        [60, -20],
        [106, 4],
      ],
    ],
  });
  const hull = "M112 214C130 330 210 358 300 358S470 330 488 214C420 246 180 246 112 214Z";
  return (
    pigment(
      fill("M-10 296C60 280 120 306 200 294S360 304 430 292 550 304 612 290V420H-10Z", "#1f6a70") +
        spray(300, 380, 320, 50, "#6ac0c0", 0.6) +
        oval(300, 212, 192, 46, COAL) +
        oval(300, 212, 180, 37, "#5a2814") +
        paddler.paint +
        inked(
          hull,
          "#c2703c",
          spray(210, 280, 90, 80, "#f0c088", 0.8) + spray(450, 300, 60, 90, "#5a2410", 0.8),
          9,
        ) +
        rimmed(
          [
            [368, 80, 9],
            [430, 230, 9],
            [476, 330, 9],
          ],
          "#e8c890",
          COAL,
          6,
        ) +
        inked("M462 306 488 298 510 366C500 384 484 386 476 376Z", "#e8c890", "", 6) +
        [
          [62, 292],
          [546, 272],
        ]
          .map(([x, y], k) =>
            placed(
              x,
              y,
              1,
              0,
              inked(
                "M-26 30C-30-20-12-40 6-38 24-36 30-14 26 30Z",
                "#4a4440",
                spray(-6, -20, 20, 20, "#a89c90", 0.7),
                5,
              ) +
                dots(
                  [
                    [4, -18],
                    [18, -18],
                  ],
                  4,
                  COAL,
                ) +
                oval(12, -8, 5, 4, COAL),
              k === 0 ? 1 : -1,
            ),
          )
          .join(""),
    ) +
    fineLines(
      paddler.lines +
        stroke(
          "M160 238C172 290 196 330 226 346M220 246C228 300 242 336 262 354M300 248V356M380 246C372 300 358 336 338 354M440 238C428 290 404 330 374 346",
          7,
          "#5a2410",
        ) +
        stroke("M130 272C230 306 370 306 470 272", 6, "#5a2410") +
        strokes(
          Array.from({ length: 13 }, (unused, k) => [
            130 + k * 28,
            224 + Math.sin((k / 12) * Math.PI) * 13,
            5,
            15,
          ]),
          5,
          CREAM,
        ) +
        stroke(
          "M20 334C44 324 60 344 84 334M120 372C144 362 160 382 184 372M400 376C424 366 440 386 464 376M530 340C554 330 570 350 594 340M230 392C254 382 270 402 294 392",
          6,
          "#c8e8e0",
        ),
    )
  );
};

export const TECHS = {
  "Mobile Home": { seed: 241, draw: carriedHut },
  "Hide Tent": { seed: 242, draw: paintedTent },
  "Hide Boat": { seed: 243, draw: roundSkinBoat },
};
