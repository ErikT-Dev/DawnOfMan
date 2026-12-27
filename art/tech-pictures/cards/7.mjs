import { STAG_BODY, stagLimbs, ground, stagAt, bison } from "../background.mjs";
import { person, painted, lined } from "../figures.mjs";
import { tufts, fur } from "../fur.mjs";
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
  BLOOD,
  strokes,
  fineLines,
} from "../paint.mjs";
import { bulk, patch } from "../patches.mjs";
import { limb, limbs, within, placed, around } from "../shapes.mjs";

const callingFace = () => {
  const SKIN = "#7a2614";
  const head = fill(
    "M-10 420C10 350 20 320 14 270-14 200 0 90 80 54 150 24 220 50 244 96L252 134 296 168 262 182C262 188 264 192 270 198L282 204C262 214 244 224 230 238 232 256 240 272 258 284L266 300C258 330 222 340 186 332 168 340 164 372 172 420Z",
    SKIN,
  );
  const hair = fill(
    "M246 100C226 34 140 6 70 36-10 70-30 170-20 280-24 330-30 380-20 420L40 420C60 380 74 330 66 290 84 270 92 240 88 214 104 180 120 150 150 132 190 126 226 120 246 100Z",
    COAL,
  );
  const mouth = fill(
    "M286 206C258 214 238 226 226 240 230 258 240 272 262 282 256 256 266 228 286 206Z",
    "#17100c",
  );
  const wave = (reach) => {
    const points = [-0.5, -0.25, 0, 0.25, 0.5].map((angle, k) => [
      262 + reach * Math.cos(angle),
      240 + reach * Math.sin(angle),
      reach * (k === 2 ? 0.1 : k % 4 === 0 ? 0.035 : 0.08) + 4,
    ]);
    return points;
  };
  const owl =
    oval(498, 92, 36, 46, "#4a2414") +
    fill("M466 62 462 30 490 50ZM530 62 534 30 506 50Z", "#4a2414") +
    oval(484, 76, 15, 15, CREAM) +
    oval(512, 76, 15, 15, CREAM) +
    fill("M492 88 504 88 498 104Z", "#d8a04c") +
    stroke("M448 142C480 134 520 136 580 130", 9, "#2a140c");
  const frog =
    oval(510, 344, 46, 28, "#d8b04c") +
    oval(478, 322, 26, 19, "#d8b04c") +
    oval(468, 304, 10, 10, "#d8b04c") +
    oval(490, 303, 10, 10, "#d8b04c") +
    oval(476, 342, 20, 17, CREAM) +
    limbs(
      [
        [
          [540, 344, 28],
          [566, 332, 20],
          [548, 374, 14],
          [580, 380, 8],
        ],
        [
          [496, 358, 16],
          [488, 376, 11],
          [470, 382, 7],
        ],
      ],
      "#b8862e",
    );
  return (
    spray(330, 240, 270, 200, "#f0c878", 0.75) +
    `<g opacity=".6">${fineLines(
      stagAt(340, 48, 0.22, "#5a2414") +
        stagAt(394, 56, 0.18, "#5a2414") +
        bison(392, 376, 0.4, "#5a2414", "#2a140c"),
    )}</g>` +
    hand(566, 230, 0.6, 12, "#8c2a17") +
    pigment(
      shaded(
        head,
        spray(210, 160, 80, 90, "#c8643a", 0.85) +
          spray(200, 300, 70, 40, "#b04a26", 0.8) +
          spray(80, 340, 80, 110, "#2a0e06", 0.8),
      ) +
        mouth +
        hair +
        limbs([wave(50), wave(88), wave(128), wave(166)], CREAM) +
        owl +
        frog,
    ) +
    fineLines(
      oval(208, 146, 17, 10, CREAM) +
        `<circle cx="213" cy="146" r="8" fill="${COAL}"/>` +
        stroke("M180 122Q206 108 236 120", 7, COAL) +
        stroke("M190 136Q210 126 232 144", 4, COAL) +
        stroke("M250 214 262 210M238 268 250 274", 7, CREAM) +
        stroke("M130 190 176 200M128 208 174 218M128 226 170 236", 6.5, CREAM) +
        oval(98, 226, 9, 15, "#c8643a") +
        oval(98, 252, 8, 8, CREAM) +
        dots(around(8, 110, 330, 78, 30, 0.2, 2.6), 8, CREAM) +
        strokes(tufts(6, 46, -10, 60, 80, 250, -10, 22), 3, "#5a3420") +
        strokes(tufts(16, 26, 60, 30, 130, 50, -20, 8), 3, "#5a3420") +
        dots(
          [
            [484, 76],
            [512, 76],
            [468, 303],
            [490, 302],
          ],
          6,
          COAL,
        ) +
        strokes(tufts(7, 16, 474, 104, 46, 24, 0, 8), 3, "#d8a04c") +
        stroke("M456 326Q470 334 490 328", 3, COAL) +
        stroke(
          "M438 76Q428 90 438 104M424 68Q410 90 424 112M438 308Q430 320 438 332M424 302Q412 320 424 338",
          4.5,
          "#8c2a17",
        ),
    )
  );
};

const talkingBodies = () => {
  const frontLegs = (x, y, spread) => [
    [
      [x - spread, y + 46],
      [x - spread - 4, y + 96],
      [x - spread - 18, y + 104],
    ],
    [
      [x + spread, y + 46],
      [x + spread + 4, y + 96],
      [x + spread + 18, y + 104],
    ],
  ];
  const cheering = person({
    isFront: true,
    size: 0.95,
    skin: "#c2562f",
    pelt: "#e8c078",
    hip: [104, 278],
    chest: [104, 204],
    head: [104, 148],
    arms: [
      [
        [50, 166],
        [42, 92],
      ],
      [
        [158, 166],
        [166, 92],
      ],
    ],
    legs: frontLegs(104, 278, 24),
  });
  const refusing = person({
    isFront: true,
    size: 0.95,
    skin: "#e8d2a4",
    light: "#fff2d0",
    shade: "#a4683a",
    mark: BLOOD,
    pelt: "#8c2a17",
    hair: "short",
    hip: [300, 272],
    chest: [300, 194],
    head: [300, 136],
    arms: [],
    legs: frontLegs(300, 276, 20),
  });
  const foldedArm = (side, colour) => {
    const joints = [
      [300 + side * 30, 192, 28],
      [300 + side * 40, 224, 27],
      [300 + side * 20, 244, 21],
      [300 - side * 28, 206, 15],
    ];
    return bulk([joints], colour, { light: "#fff2d0", shade: "#a4683a" });
  };
  const shadedChest = patch(
    "M272 186C286 172 314 172 328 186L330 254H270Z",
    "#a4683a",
    spray(300, 180, 40, 26, "#e8d2a4", 0.9),
  );
  const crossed = foldedArm(1, "#c8965c") + foldedArm(-1, "#f2dfb4");
  const welcoming = person({
    isFront: true,
    size: 0.95,
    skin: "#d8973a",
    light: "#f0c878",
    shade: "#6a3a18",
    mark: COAL,
    pelt: "#efe3c8",
    hair: "bun",
    hip: [492, 278],
    chest: [492, 204],
    head: [492, 148],
    arms: [
      [
        [432, 210],
        [392, 176],
      ],
      [
        [548, 210],
        [584, 176],
      ],
    ],
    legs: frontLegs(492, 278, 34),
  });
  const people = [cheering, refusing, welcoming];
  return (
    spray(104, 230, 130, 190, "#b8803e", 0.6) +
    spray(300, 230, 130, 190, "#8a3c22", 0.7) +
    spray(492, 230, 130, 190, "#a4683a", 0.6) +
    `<g opacity=".6">${fineLines(bison(300, 46, 0.6, "#c07a44", "#2a1710") + stagAt(390, 60, 0.18, "#c9a67a", -1) + stagAt(210, 60, 0.18, "#c9a67a"))}</g>` +
    hand(200, 206, 0.62, -8, "#d8973a") +
    hand(400, 262, 0.62, 10, "#c2562f") +
    hand(204, 330, 0.5, 14, "#e8d2a4") +
    pigment(ground(394, "#a87a4a") + painted(people) + shadedChest) +
    fineLines(
      lined(people) +
        stroke("M66 66 62 50M104 80 104 62M142 66 146 50", 5, CREAM) +
        strokes(tufts(9, 50, 10, 390, 580, 10, 1, -14), 2.6, "#d8a04c"),
    ) +
    pigment(crossed) +
    fineLines(stroke("M286 226 296 241M299 216 309 231", 4, BLOOD))
  );
};

const bellowingStag = () => {
  const COAT = "#5a2010";
  const body =
    limbs(
      [
        [
          [214, 252, 108],
          [310, 250, 96],
          [408, 244, 104],
        ],
        [
          [204, 240, 100],
          [186, 180, 78],
          [186, 128, 54],
        ],
        [
          [196, 122, 52],
          [160, 92, 40],
          [116, 60, 24],
        ],
        [
          [192, 130, 44],
          [158, 122, 26],
          [128, 112, 14],
        ],
        [
          [202, 278, 54],
          [196, 324, 28],
          [204, 388, 16],
        ],
        [
          [240, 280, 48],
          [252, 326, 26],
          [246, 388, 16],
        ],
        [
          [424, 262, 76],
          [446, 314, 34],
          [430, 346, 21],
          [440, 388, 16],
        ],
        [
          [390, 270, 64],
          [396, 318, 32],
          [380, 348, 20],
          [386, 388, 16],
        ],
        [
          [456, 218, 22],
          [474, 238, 18],
          [470, 262, 8],
        ],
      ],
      COAT,
    ) + fill("M206 106C226 92 250 96 262 108 246 124 224 128 206 124Z", COAT);
  const antlers = limbs(
    [
      [
        [204, 100, 17],
        [262, 74, 15],
        [330, 84, 13],
        [384, 44, 7],
      ],
      [
        [262, 74, 13],
        [280, 40, 10],
        [274, 8, 6],
      ],
      [
        [322, 84, 12],
        [340, 48, 9],
        [332, 16, 5],
      ],
      [
        [338, 80, 12],
        [376, 96, 9],
        [408, 90, 5],
      ],
      [
        [220, 92, 12],
        [216, 56, 9],
        [226, 26, 5],
      ],
      [
        [204, 106, 14],
        [262, 118, 12],
        [320, 146, 9],
        [370, 142, 5],
      ],
      [
        [296, 134, 9],
        [310, 172, 5],
      ],
    ],
    COAL,
  );
  const breath = [
    [84, 34, 26, 15],
    [50, 60, 22, 13],
    [70, 88, 26, 14],
    [30, 26, 18, 11],
    [28, 96, 18, 11],
  ];
  return (
    spray(280, 220, 300, 200, "#c08a5a", 0.65) +
    spray(70, 66, 130, 90, "#b04a26", 0.85) +
    `<g opacity=".8">${fineLines(
      bison(540, 60, 0.6, "#9a5a3a", "#2a1a12", -1) + stagAt(470, 64, 0.17, "#9a5a3a", -1),
    )}</g>` +
    hand(552, 160, 0.62, 12, "#93301b") +
    pigment(
      stroke("M12 398C160 390 420 402 590 394", 7, "#6a4a34") +
        breath
          .map(([x, y, rx, ry], k) => oval(x, y, rx, ry, k % 2 === 0 ? "#a43c1e" : "#c8643a"))
          .join("") +
        antlers +
        shaded(
          body,
          spray(320, 214, 150, 34, "#b8602e", 0.9) +
            spray(150, 84, 50, 26, "#b8602e", 0.7) +
            spray(320, 300, 160, 30, "#2a0e06", 0.8),
        ) +
        placed(
          78,
          322,
          0.5,
          0,
          `<g transform="translate(-370 -200)">${fill(STAG_BODY, "#8a5a3a")}${stagLimbs("#8a5a3a")}</g>`,
          -1,
        ),
    ) +
    fineLines(
      within(body, fur(5, 34, 150, 150, 80, 120, -6, 20, 4, ["#2a0e06", "#a4562c"])) +
        fur(8, 24, 270, 200, 170, 60, 14, 4, 2.6, ["#2a0e06", "#c8743e"]) +
        oval(168, 88, 7, 5.5, CREAM) +
        `<circle cx="167" cy="87" r="3.4" fill="${COAL}"/>` +
        oval(118, 58, 6, 4.5, COAL) +
        stroke("M144 96 122 84", 4, CREAM) +
        dots(
          around(9, 360, 250, 74, 44, 3.5, 6).map(([x, y]) => [x, y]),
          5,
          CREAM,
        ) +
        stroke("M100 64Q92 78 100 92M84 58Q72 76 84 98", 4, "#8c2a17") +
        dots(
          around(8, 0, 0, 0, 0).map((unused, k) => [498 + k * 12, 250 + (k % 2) * 10]),
          4,
          BLOOD,
        ) +
        strokes(tufts(9, 50, 10, 392, 580, 12, 1, -16), 2.8, "#4a3024"),
    )
  );
};

export const TECHS = {
  "Different Sounds": { seed: 24, draw: callingFace },
  "Body Language": { seed: 25, draw: talkingBodies },
  "Mating Call": { seed: 26, draw: bellowingStag },
};
