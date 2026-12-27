import { ground, stagAt, bison, villager } from "../background.mjs";
import { person } from "../figures.mjs";
import { tufts } from "../fur.mjs";
import {
  stroke,
  fill,
  spray,
  oval,
  chance,
  hand,
  dots,
  pigment,
  shaded,
  COAL,
  CREAM,
  BLOOD,
  strokes,
  fineLines,
} from "../paint.mjs";
import { limb, limbs, placed, around } from "../shapes.mjs";

const stalkGatherer = () => {
  const stalk = (x, top, lean, colour) => {
    const stem = [
      [x, 396, 9],
      [x + lean * 0.3, (396 + top) / 2, 8],
      [x + lean, top, 6],
    ];
    const grains = Array.from({ length: 7 }, (unused, k) =>
      placed(
        x + lean + (k % 2 === 0 ? -8 : 8),
        top - 34 + k * 11,
        1,
        k % 2 === 0 ? -28 : 28,
        oval(0, 0, 7, 13, colour),
      ),
    ).join("");
    return (
      limb(stem, "#5a2a12") +
      grains +
      placed(x + lean, top - 46, 1, 0, oval(0, 0, 7, 13, colour)) +
      stroke(
        `M${x + lean * 0.4} ${top + 150}q14-34 26-46M${x + lean * 0.2} ${top + 200}q-14-34-26-46`,
        9,
        "#5a2a12",
      )
    );
  };
  const gatherer = person({
    size: 1.12,
    skin: "#a43c1e",
    pelt: COAL,
    hip: [128, 232],
    chest: [214, 170],
    head: [274, 168],
    turn: 24,
    arms: [
      [
        [262, 238],
        [330, 262],
      ],
      [
        [280, 214],
        [350, 206],
      ],
    ],
    legs: [
      [
        [170, 300],
        [180, 370],
        [212, 382],
      ],
      [
        [130, 306],
        [104, 372],
        [136, 384],
      ],
    ],
  });
  const bag = shaded(
    fill(
      "M148 214C186 196 226 214 240 246 252 286 232 322 194 322 154 322 132 290 134 256 136 238 140 222 148 214Z",
      "#efe3c8",
    ),
    spray(210, 310, 60, 40, "#8a5a34", 0.8),
  );
  const basket = (x, y, size) =>
    placed(
      x,
      y,
      size,
      0,
      fill("M-40-20 40-20 30 28-30 28Z", "#8c4a22") +
        dots(
          [
            [-28, -24],
            [-14, -30],
            [0, -26],
            [14, -31],
            [28, -24],
          ],
          10,
          "#e8a848",
        ) +
        stroke("M-36-8H36M-34 6H34M-31 18H31", 4, "#2e160e"),
    );
  return (
    spray(220, 220, 260, 200, "#f0cc80", 0.7) +
    `<g opacity=".75">${fineLines(bison(70, 56, 0.6, "#7a3a20", "#2a140c") + villager(170, 84, 0.62, "#5a2414", "#a43c1e") + villager(208, 86, 0.54, "#7a3a20", "#4a2010", -1))}</g>` +
    hand(44, 160, 0.6, -12, "#8c2a17") +
    pigment(
      ground(396, "#6a3018") +
        [
          [372, 150, 8, COAL],
          [416, 96, -10, "#8c2a17"],
          [462, 130, 10, COAL],
          [508, 84, -6, "#8c2a17"],
          [552, 140, 12, COAL],
          [586, 100, -4, "#8c2a17"],
        ]
          .map((plant) => stalk(...plant))
          .join("") +
        gatherer.paint +
        bag +
        limb(
          [
            [152, 224, 9],
            [196, 160, 10],
            [232, 178, 8],
          ],
          "#efe3c8",
        ) +
        basket(274, 366, 0.92) +
        basket(52, 370, 0.74),
    ) +
    fineLines(
      gatherer.lines +
        stroke(
          "M150 250Q190 262 238 250M142 276Q190 290 242 274M148 300Q190 312 232 300",
          4.5,
          BLOOD,
        ) +
        dots(
          [
            [168, 208],
            [184, 202],
            [200, 206],
            [216, 214],
          ],
          8,
          "#8c2a17",
        ) +
        [
          [440, 44],
          [476, 30],
          [350, 76],
          [534, 36],
        ]
          .map(
            ([x, y]) =>
              oval(x, y, 7, 5, COAL) +
              oval(x - 3, y - 8, 4, 6, CREAM) +
              oval(x + 5, y - 8, 4, 6, CREAM),
          )
          .join("") +
        strokes(tufts(9, 50, 10, 392, 580, 12, 2, -14), 2.8, "#4a2010"),
    )
  );
};

const brimmingShell = () => {
  const roll = chance(53);
  const shell = fill(
    "M116 148C112 270 180 372 300 374 420 372 488 270 484 148 440 172 380 182 300 182 220 182 160 172 116 148Z",
    CREAM,
  );
  const seeds = Array.from({ length: 90 }, () => {
    const across = (roll() - 0.5) * 2;
    return [300 + across * 168, 158 - (1 - across * across) * 92 * roll() + roll() * 12];
  });
  const spilled = [
    [92, 386],
    [120, 392],
    [146, 384],
    [470, 388],
    [496, 380],
    [522, 392],
    [100, 200],
    [84, 262],
    [96, 320],
    [508, 230],
    [516, 300],
  ];
  const zigzag = (y, half, count) =>
    `M${300 - half} ${y}${Array.from({ length: count }, (unused, k) => `L${300 - half + ((k + 1) * 2 * half) / count} ${y + (k % 2 === 0 ? 22 : 0)}`).join("")}`;
  return (
    spray(300, 220, 290, 210, "#c9862e", 0.8) +
    `<g opacity=".6">${fineLines(bison(66, 60, 0.6, "#c07a44", "#2a1710") + stagAt(536, 62, 0.22, "#c9a67a", -1) + villager(562, 200, 0.8, "#a4683a", "#6a4630", -1))}</g>` +
    hand(44, 170, 0.56, -10, "#c2562f") +
    pigment(
      ground(398, "#a87a4a") +
        fill(
          "M126 156C160 84 240 54 300 54 364 54 440 86 474 156 420 186 180 186 126 156Z",
          "#8a4a1a",
        ) +
        seeds
          .map(([x, y], k) =>
            placed(
              x,
              y,
              1,
              (k * 47) % 180,
              oval(0, 0, 13, 8.5, ["#e8a838", "#d87a2e", "#f0c870"][k % 3]),
            ),
          )
          .join("") +
        shaded(
          shell,
          spray(430, 320, 130, 120, "#8a5a34", 0.95) + spray(200, 220, 70, 80, "#fffaf0", 0.8),
        ),
    ) +
    fineLines(
      stroke("M116 148C160 172 220 182 300 182S440 172 484 148", 7, COAL) +
        stroke("M126 206C180 226 230 232 300 232S420 226 474 206", 5, COAL) +
        stroke("M154 284C200 300 250 306 300 306S400 300 446 284", 5, COAL) +
        stroke(zigzag(246, 140, 14), 5.5, BLOOD) +
        dots(
          around(15, 0, 0, 0, 0).map((unused, k) => [
            140 + k * 23,
            196 + Math.sin((k * Math.PI) / 14) * 12,
          ]),
          5,
          BLOOD,
        ) +
        stroke(
          "M210 322 220 336M240 328 248 344M270 332 274 350M330 332 326 350M360 328 352 344M390 322 380 336",
          5,
          COAL,
        ) +
        spilled
          .map(([x, y], k) => placed(x, y, 0.8, k * 40, oval(0, 0, 12, 8, "#e8a838")))
          .join("") +
        strokes(tufts(9, 40, 10, 394, 580, 10, 1, -14), 2.6, "#d8a04c"),
    )
  );
};

const plantRow = () => {
  const leaf =
    fill("M74 332C20 280 12 160 76 66 138 160 130 280 74 332Z", COAL) +
    limb(
      [
        [74, 320, 11],
        [70, 374, 8],
      ],
      COAL,
    );
  const root =
    fill(
      "M168 132C186 108 224 110 236 134 246 180 226 240 212 290 206 322 200 344 196 372 188 340 184 300 176 262 164 210 158 164 168 132Z",
      "#b8602e",
    ) +
    limbs(
      [
        [
          [226, 214, 13],
          [248, 250, 8],
          [250, 286, 4],
        ],
        [
          [178, 250, 13],
          [156, 284, 8],
          [154, 316, 4],
        ],
      ],
      "#b8602e",
    ) +
    stroke("M190 118C180 90 172 78 160 66M202 114V60M214 118C226 90 232 80 244 68", 9, COAL);
  const reed =
    limb(
      [
        [304, 376, 13],
        [302, 230, 12],
        [304, 60, 9],
      ],
      "#8a5426",
    ) +
    limb(
      [
        [303, 92, 30],
        [303, 176, 32],
      ],
      "#4a1e10",
    ) +
    limbs(
      [
        [
          [302, 350, 13],
          [270, 270, 15],
          [262, 206, 4],
        ],
        [
          [304, 350, 13],
          [338, 280, 15],
          [344, 222, 4],
        ],
      ],
      "#8a5426",
    );
  const bark = shaded(
    fill(
      "M378 74 402 62 424 72 440 62 442 180 434 290 444 368 420 376 398 366 380 376 386 262 376 170Z",
      "#8c2f18",
    ),
    spray(440, 220, 34, 180, "#3a140a", 0.9),
  );
  const petals = around(9, 528, 128, 42, 42)
    .map(([x, y], k) =>
      placed(x, y, 1, k * 40 + 90, oval(0, 0, 15, 27, k % 2 === 0 ? "#c2482a" : "#a42c18")),
    )
    .join("");
  const flower =
    limb(
      [
        [528, 150, 11],
        [534, 270, 12],
        [526, 376, 10],
      ],
      COAL,
    ) +
    fill(
      "M532 290C552 250 584 250 590 256 582 288 556 300 532 290ZM530 326C506 288 480 292 474 300 486 328 508 336 530 326Z",
      COAL,
    ) +
    petals +
    oval(528, 128, 25, 25, "#e8a838");
  return (
    spray(300, 220, 330, 170, "#e8c08a", 0.7) +
    `<g opacity=".75">${fineLines(bison(130, 32, 0.4, "#9a5a3a", "#2a1a12") + stagAt(400, 32, 0.13, "#9a5a3a") + stagAt(440, 34, 0.12, "#9a5a3a"))}</g>` +
    pigment(leaf + shaded(root, spray(188, 160, 20, 90, "#f0a868", 0.9)) + reed + bark + flower) +
    fineLines(
      stroke(
        "M74 88V318M74 130 46 158M74 130 102 158M74 176 36 208M74 176 112 208M74 222 38 252M74 222 110 252M74 266 48 290M74 266 100 290",
        5,
        "#d8c8ac",
      ) +
        stroke(
          "M172 160 200 168M206 190 230 184M176 218 204 226M196 262 216 256M188 300 204 304",
          4.5,
          "#4a1c10",
        ) +
        stroke("M294 104H312M294 122H312M294 140H312M294 158H312", 4, "#c8843a") +
        stroke(
          "M392 92C400 150 388 200 398 260S394 330 400 354M412 84C420 140 408 200 416 262S412 330 418 360M430 80C434 150 424 210 430 280",
          4.5,
          "#e0a070",
        ) +
        dots(around(8, 528, 128, 14, 14), 3.6, "#6a3018") +
        dots(
          around(34, 0, 0, 0, 0).map((unused, k) => [20 + k * 17, 392]),
          3,
          BLOOD,
        ),
    )
  );
};

export const TECHS = {
  Gathering: { seed: 48, draw: stalkGatherer },
  Container: { seed: 49, draw: brimmingShell },
  "Plant Matter": { seed: 50, draw: plantRow },
};
