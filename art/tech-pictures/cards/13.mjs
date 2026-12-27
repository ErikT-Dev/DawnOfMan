import { ground, stagAt, bison, villager } from "../background.mjs";
import { person, painted, lined } from "../figures.mjs";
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

const logHut = () => {
  const LEFT = [70, 104, 138, 172, 206, 240];
  const logs = LEFT.map((x, k) =>
    limb(
      [
        [x, 384, 34],
        [(x + 290 + k * 4) / 2, 218, 28],
        [286 + k * 4, 44 - k * 4, 19],
      ],
      k % 2 === 0 ? "#7a2e16" : "#5a2010",
    ),
  );
  const right = LEFT.map((x, k) =>
    limb(
      [
        [600 - x, 384, 34],
        [(600 - x + 310 - k * 4) / 2, 218, 28],
        [314 - k * 4, 44 - k * 4, 19],
      ],
      k % 2 === 0 ? "#8c3a1c" : "#64240f",
    ),
  );
  const doorway = fill("M236 390C238 300 262 220 300 188 338 220 362 300 364 390Z", COAL);
  const axe =
    limb(
      [
        [512, 392, 12],
        [548, 312, 11],
      ],
      "#4a2010",
    ) + fill("M530 312 540 290 578 300 584 326 548 332Z", "#17100c");
  return (
    spray(300, 230, 310, 210, "#f0cc80", 0.8) +
    `<g opacity=".75">${fineLines(bison(74, 60, 0.62, "#7a3a20", "#2a140c") + stagAt(520, 70, 0.22, "#7a3a20", -1) + villager(40, 340, 1, "#5a2414", "#a43c1e"))}</g>` +
    hand(134, 128, 0.62, -12, "#8c2a17") +
    pigment(
      ground(394, "#6a3018") +
        logs.join("") +
        right.join("") +
        doorway +
        limb(
          [
            [218, 388, 24],
            [252, 270, 20],
            [306, 164, 17],
          ],
          "#efe3c8",
        ) +
        limb(
          [
            [382, 388, 24],
            [348, 270, 20],
            [294, 164, 17],
          ],
          "#efe3c8",
        ) +
        axe,
    ) +
    fineLines(
      stroke("M268 82Q300 96 332 82M264 92Q300 108 336 92M262 104Q300 120 338 104", 6, "#e8c078") +
        stroke("M290 176 312 190M310 174 288 192", 5, BLOOD) +
        strokes(tufts(4, 30, 110, 210, 110, 160, 7, -13), 3, "#c8743e") +
        strokes(tufts(5, 30, 384, 210, 110, 160, -7, -13), 3, "#c8743e") +
        stroke(
          "M88 330 104 338M124 320 140 328M160 310 176 318M480 338 496 330M446 326 462 318M424 300 438 292",
          4,
          "#2a0e06",
        ) +
        dots(around(9, 300, 330, 34, 26, Math.PI * 1.1, Math.PI * 1.95), 3.6, "#8c2a17") +
        fill(
          "M446 388 458 374 470 390ZM480 392 490 382 500 394ZM420 394 428 384 438 395Z",
          "#d87a34",
        ) +
        stroke("M312 22C330 4 306-6 324-20M296 18C280 4 300-6 288-20", 5, "#5a2414") +
        stroke(
          "M400 60Q408 50 416 60 424 50 432 60M188 44Q196 34 204 44 212 34 220 44",
          3.6,
          COAL,
        ) +
        strokes(tufts(9, 50, 10, 392, 580, 12, 2, -14), 2.8, "#4a2010"),
    )
  );
};

const raisedPost = () => {
  const post = limbs(
    [
      [
        [300, 420, 46],
        [302, 250, 40],
        [300, 130, 36],
      ],
      [
        [300, 140, 32],
        [270, 84, 26],
        [234, 10, 19],
      ],
      [
        [300, 140, 32],
        [330, 84, 26],
        [368, 10, 19],
      ],
    ],
    CREAM,
  );
  const builder = (flip, looks) => {
    const x = (value) => (flip === 1 ? value : 600 - value);
    return person({
      size: 1,
      look: flip,
      hip: [x(116), 270],
      chest: [x(96), 190],
      head: [x(112), 128],
      turn: -10 * flip,
      arms: [
        [
          [x(150), 184],
          [x(206), 150],
        ],
        [
          [x(134), 226],
          [x(186), 178],
        ],
      ],
      legs: [
        [
          [x(168), 306],
          [x(196), 368],
          [x(220), 380],
        ],
        [
          [x(130), 332],
          [x(96), 376],
          [x(122), 386],
        ],
      ],
      ...looks,
    });
  };
  const builders = [
    builder(1, { skin: COAL, light: "#8a4626", pelt: "#e0a848" }),
    builder(-1, {
      skin: "#e0a848",
      light: "#f6dca0",
      shade: "#7a4a1c",
      pelt: "#17100c",
      mark: COAL,
      hair: "bun",
      seed: 9,
    }),
  ];
  return (
    spray(300, 200, 260, 220, "#c9742e", 0.7) +
    `<g opacity=".75">${fineLines(bison(62, 46, 0.6, "#c07a34", "#2a0e06") + stagAt(540, 50, 0.2, "#d8a04c", -1))}</g>` +
    hand(180, 60, 0.56, -10, "#e0a848") +
    hand(426, 60, 0.56, 10, "#e0a848") +
    pigment(
      fill(
        "M-10 384C120 374 220 388 262 392 282 402 320 402 340 392 420 384 520 376 610 386L610 420-10 420Z",
        "#3a1008",
      ) +
        stroke(
          "M252 40C230 80 210 120 196 152 188 186 196 210 190 240M350 40C372 80 390 120 404 152 412 186 404 210 410 240",
          9,
          "#e8c078",
        ) +
        shaded(post, spray(324, 260, 26, 170, "#a4683a", 0.8)) +
        painted(builders) +
        limb(
          [
            [24, 384, 12],
            [30, 260, 12],
          ],
          "#e8c078",
        ) +
        limb(
          [
            [44, 384, 12],
            [46, 246, 12],
          ],
          "#c8944e",
        ) +
        limb(
          [
            [574, 384, 12],
            [570, 256, 12],
          ],
          "#e8c078",
        ),
    ) +
    fineLines(
      lined(builders) +
        stroke("M284 140 318 152M282 152 318 164M284 164 318 176", 6, BLOOD) +
        stroke("M296 210 300 262M310 280 308 330M292 330 296 372", 3, "#7a4a24") +
        stroke("M18 312 56 306M560 312 584 308", 5, BLOOD) +
        dots(
          [
            [226, 398],
            [244, 402],
            [360, 402],
            [378, 396],
            [150, 400],
            [460, 400],
          ],
          6,
          "#d8a04c",
        ) +
        stroke("M264 18 270 6M300 16V2M336 18 330 6", 5, "#e0a848"),
    )
  );
};

const longHouse = () => {
  const wall = fill("M66 336 70 206 530 206 536 336Z", "#c2703a");
  const roof = fill(
    "M26 220C60 130 130 82 200 74 300 64 400 66 440 78 510 98 556 150 576 220 480 208 120 208 26 220Z",
    "#2a1710",
  );
  const path = fill(
    "M268 336 332 336C340 356 390 376 470 420L150 420C230 380 262 358 268 336Z",
    "#e8cfa0",
  );
  const next = chance(23);
  const thatch = Array.from({ length: 110 }, () => [
    40 + next() * 520,
    84 + next() * 116,
    (next() - 0.5) * 8,
    22,
  ]);
  const prints = [
    [104, 262, -12, "#8c2a17"],
    [146, 286, 8, CREAM],
    [184, 254, -4, "#17100c"],
    [222, 290, 10, "#8c2a17"],
    [380, 258, -8, CREAM],
    [420, 290, 10, "#8c2a17"],
    [458, 256, 4, "#17100c"],
    [498, 286, -10, CREAM],
  ];
  const print = ([x, y, turn, colour]) =>
    placed(
      x,
      y,
      0.46,
      turn,
      oval(0, 2, 19, 21, colour) +
        stroke("M-12-10-19-40M-4-14-6-48M5-14 8-46M13-8 22-36M-14 10-36-6", 9.5, colour),
    );
  return (
    spray(300, 210, 330, 180, "#c08a5a", 0.6) +
    `<g opacity=".8">${fineLines(stagAt(66, 46, 0.18, "#9a5a3a") + bison(530, 46, 0.55, "#9a5a3a", "#2a1a12", -1))}</g>` +
    pigment(
      stroke("M8 338C120 332 220 342 300 338S500 332 592 340", 9, "#6a4a34") +
        shaded(path, spray(310, 410, 170, 40, "#a4683a", 0.8)) +
        shaded(wall, spray(300, 210, 280, 40, "#5a1f10", 0.9)) +
        fill("M262 338C260 270 268 232 300 228 332 232 340 270 338 338Z", COAL) +
        limbs(
          [
            [
              [70, 210, 15],
              [66, 338, 17],
            ],
            [
              [530, 210, 15],
              [536, 338, 17],
            ],
            [
              [252, 214, 13],
              [250, 338, 15],
            ],
            [
              [348, 214, 13],
              [350, 338, 15],
            ],
          ],
          "#4a2010",
        ) +
        shaded(roof, spray(300, 90, 230, 40, "#8a5a3a", 0.8)) +
        villager(42, 372, 1.1, "#5e3e2e", "#a4683a") +
        villager(562, 374, 1.05, "#7a2e1a", "#4a3024", -1),
    ) +
    fineLines(
      strokes(
        thatch.filter(([x, y]) => y > 90 + Math.abs(x - 300) * 0.32 - 30),
        3,
        "#a4683a",
      ) +
        stroke("M58 192C180 176 420 176 544 192M100 140C200 122 400 122 500 140", 5, "#c8944e") +
        prints.map(print).join("") +
        stroke("M210 66C196 46 222 36 208 14M222 68C216 52 236 44 228 28", 5, "#6a4a34") +
        stroke(
          "M286 356 280 366M312 352 316 362M262 376 254 388M330 374 338 386M240 396 230 406M360 394 370 404M298 382 298 394",
          5,
          "#8a5a34",
        ) +
        dots(
          around(9, 300, 296, 0, 0).map((unused, k) => [268 + k * 8, 222]),
          3,
          CREAM,
        ) +
        strokes(tufts(9, 26, 6, 340, 200, 10, 1, -14), 2.8, "#4a3024") +
        strokes(tufts(19, 26, 400, 340, 190, 10, 1, -14), 2.8, "#4a3024"),
    )
  );
};

export const TECHS = {
  "Wood Hut": { seed: 39, draw: logHut },
  Building: { seed: 40, draw: raisedPost },
  "Permanent Home": { seed: 41, draw: longHouse },
};
