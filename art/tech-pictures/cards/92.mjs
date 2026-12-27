import { face, painted, lined } from "../figures.mjs";
import {
  stroke,
  fill,
  spray,
  oval,
  dots,
  pigment,
  shaded,
  COAL,
  strokes,
  fineLines,
} from "../paint.mjs";
import { within, placed } from "../shapes.mjs";
import { rimmed, rimmedLimbs, inked } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";
import { sheep } from "../field_parts.mjs";

const patternedCloak = () => {
  const cloak =
    "M300 92C370 92 420 120 452 176 490 250 512 330 520 396 380 418 220 418 80 396 88 330 110 250 148 176 180 120 230 92 300 92Z";
  const zigzag = (y, tall, count) =>
    `M60 ${y}${Array.from({ length: count }, (unused, k) => `L${60 + ((k + 1) * 480) / count} ${y + (k % 2 ? 0 : -tall)}`).join("")}`;
  const child = inPose("front", {
    at: [556, 330],
    size: 0.42,
    skin: "#e8c890",
    light: "#fff0c8",
    pelt: "#17100c",
    hair: "short",
    mark: "#5a9a94",
    arms: [
      [
        [-34, -40],
        [14, -60],
      ],
      [
        [34, -40],
        [-14, -44],
      ],
    ],
  });
  const head = face({
    at: [300, 52],
    size: 1,
    isFront: true,
    skin: "#c2703c",
    light: "#f0a868",
    hair: "short",
  });
  return (
    spray(300, 230, 280, 220, "#e8a050", 0.6) +
    pigment(
      head.paint +
        inked(
          cloak,
          "#f0e4c8",
          within(
            fill(cloak, "#000"),
            stroke("M60 200H540", 30, "#a4281a") +
              stroke(zigzag(272, 34, 16), 13, "#1f6a70") +
              stroke("M60 312H540", 26, "#17100c") +
              stroke(zigzag(378, 34, 16), 13, "#a4281a"),
          ),
          11,
        ) +
        oval(300, 116, 92, 44, COAL) +
        oval(300, 114, 82, 35, "#e0a030") +
        oval(300, 102, 42, 16, COAL) +
        oval(300, 100, 34, 12, "#c2703c") +
        stroke("M300 150V404", 8, COAL) +
        rimmed(
          [
            [256, 178, 11],
            [350, 162, 9],
          ],
          "#f8d870",
          COAL,
          6,
        ) +
        oval(256, 178, 17, 17, COAL) +
        oval(256, 178, 11, 11, "#f8d870") +
        strokes(
          Array.from({ length: 22 }, (unused, k) => [
            90 + k * 20,
            398 + Math.sin((k / 21) * Math.PI) * 10,
            0,
            14,
          ]),
          7,
          "#f0e4c8",
        ) +
        child.paint,
    ) +
    fineLines(
      head.lines +
        child.lines +
        dots(
          Array.from({ length: 13 }, (unused, k) => [90 + k * 35, 312]),
          6,
          "#f0e4c8",
        ) +
        dots(
          Array.from({ length: 11 }, (unused, k) => [130 + k * 34, 200]),
          6,
          "#f0c860",
        ) +
        stroke("M226 112C250 140 350 140 374 112M238 98C240 124 360 124 362 98", 5, "#8c4a1c") +
        stroke(
          "M522 250 530 262 522 274M590 250 582 262 590 274M40 60 52 72M52 60 40 72M80 130 92 142M92 130 80 142M540 80 552 92M552 80 540 92M500 150 512 162M512 150 500 162",
          5,
          "#c8e0e0",
        ),
    )
  );
};

const shearsInFleece = () => {
  const lumps = [
    [90, 270, 50],
    [140, 206, 56],
    [214, 164, 58],
    [300, 150, 62],
    [386, 168, 58],
    [450, 214, 54],
    [490, 280, 48],
    [430, 330, 52],
    [340, 346, 56],
    [240, 346, 56],
    [150, 328, 52],
    [290, 250, 110],
    [190, 260, 80],
    [390, 262, 80],
  ];
  const cloud = (extra, colour) =>
    lumps.map(([x, y, r]) => oval(x, y, r + extra, r + extra, colour)).join("");
  const curls = [
    [96, 260],
    [150, 200],
    [220, 156],
    [310, 140],
    [456, 220],
    [476, 290],
    [410, 336],
    [330, 352],
    [150, 322],
    [200, 290],
    [390, 250],
    [180, 236],
  ];
  const blade = (side) =>
    placed(
      0,
      0,
      1,
      side * 13,
      inked(
        "M-13 0C-22-60-18-130 0-176 18-130 22-60 13 0Z",
        "#9aa8b0",
        spray(-6 * side, -90, 12, 80, "#f4f8f8", 0.9),
        7,
      ),
    );
  return (
    pigment(
      cloud(12, "#3a2418") +
        shaded(cloud(0, "#fbf4e2"), spray(330, 360, 230, 80, "#c8a888", 0.7)) +
        placed(
          312,
          262,
          1.05,
          38,
          blade(-1) +
            blade(1) +
            rimmed(
              [
                [-12, -4, 17],
                [-26, 60, 17],
                [-22, 108, 19],
                [0, 128, 19],
                [22, 108, 19],
                [26, 60, 17],
                [12, -4, 17],
              ],
              "#76808a",
              COAL,
              8,
            ) +
            rimmed(
              [
                [-25, 50, 23],
                [-24, 92, 23],
              ],
              "#a4281a",
              COAL,
              7,
            ) +
            rimmed(
              [
                [25, 50, 23],
                [24, 92, 23],
              ],
              "#a4281a",
              COAL,
              7,
            ),
        ) +
        rimmedLimbs(
          [
            [
              [520, 100, 40],
              [560, 98, 42],
            ],
            [
              [512, 112, 11],
              [508, 148, 9],
            ],
            [
              [526, 114, 11],
              [524, 150, 9],
            ],
            [
              [556, 114, 11],
              [556, 150, 9],
            ],
            [
              [570, 112, 11],
              [574, 148, 9],
            ],
            [
              [510, 88, 20],
              [490, 62, 20],
              [474, 68, 15],
            ],
            [
              [498, 56, 8],
              [514, 58, 5],
            ],
          ],
          "#e0a890",
          COAL,
          7,
        ) +
        inked("M20 60H96V84H20Z", "#8c4a1c", "", 6) +
        inked("M50 20H66V60H50Z", "#8c4a1c", "", 6),
    ) +
    fineLines(
      stroke(
        curls.map(([x, y]) => `M${x} ${y}a16 16 0 1 1 16 16a9 9 0 1 1 0-16`).join(""),
        5,
        "#a88464",
      ) +
        strokes(
          [0, 1, 2, 3, 4, 5, 6].map((k) => [26 + k * 11, 86, 0, 22]),
          5,
          "#5a2814",
        ) +
        dots([[486, 62]], 4, COAL) +
        stroke("M528 88 534 98M546 86 552 96M562 92 566 102", 4, "#a4562c") +
        stroke(
          "M58 382a10 10 0 1 1 10 10M540 366a10 10 0 1 1 10 10M556 210a9 9 0 1 1 9 9",
          5,
          "#8c6a50",
        ),
    )
  );
};

const threeSheep = () => {
  const white = { wool: "#f4ecd8", skin: "#3a1a10", curl: "#a88464" };
  const brown = { wool: "#b0683a", skin: "#1c100c", curl: "#5a2410" };
  const flock = [
    sheep(94, 196, 0.8, 1, white),
    sheep(280, 184, 0.8, 1, brown),
    sheep(466, 196, 0.8, 1, white),
  ];
  const lamb = sheep(236, 340, 0.4, 1, white);
  return (
    spray(300, 200, 330, 190, "#c2883c", 0.75) +
    pigment(
      fill("M-10 296C120 276 260 306 380 290S560 290 612 284V420H-10Z", "#3a4a1c") +
        painted(flock) +
        lamb.paint +
        rimmed(
          [
            [424, 420, 12],
            [430, 330, 11],
            [436, 306, 11],
          ],
          "#e0a850",
          COAL,
          6,
        ) +
        rimmed(
          [
            [436, 312, 11],
            [440, 284, 11],
            [466, 280, 11],
            [468, 304, 9],
          ],
          "#e0a850",
          COAL,
          6,
        ),
    ) +
    fineLines(
      lined(flock) +
        lamb.lines +
        stroke(
          "M40 350 34 334M46 350 48 330M52 350 60 336M330 372 324 356M336 372 338 352M342 372 350 358M530 350 524 334M536 350 538 330M542 350 550 336M130 390 124 376M136 390 138 372",
          5,
          "#a8b848",
        ),
    )
  );
};

export const TECHS = {
  "Woolen Clothing": { seed: 271, draw: patternedCloak },
  Wool: { seed: 272, draw: shearsInFleece },
  Sheep: { seed: 273, draw: threeSheep },
};
