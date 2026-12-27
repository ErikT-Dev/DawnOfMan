import { hut } from "../camp_parts.mjs";
import { person } from "../figures.mjs";
import { fur } from "../fur.mjs";
import {
  dots,
  fill,
  fineLines,
  hand,
  oval,
  pigment,
  shaded,
  spray,
  stroke,
  strokes,
} from "../paint.mjs";
import { BLOOD, BONE, CHALK, CLAY, COAL, CREAM, HIDE, RED_OCHRE, RUST, SOOT } from "../palette.mjs";
import { bandsOn, bulk, farHerd, mirrored, patch } from "../patches.mjs";
import { around, limb, limbs, placed, within } from "../shapes.mjs";
import { STANDING, fish, posed } from "../small_parts.mjs";

const rulerOverVillages = () => {
  const ruler = person({
    size: 1.12,
    skin: "#2e140c",
    light: "#a4562c",
    pelt: "#e8c27a",
    mark: "#f4e4c0",
    isFront: true,
    hair: "long",
    hip: [300, 214],
    chest: [300, 136],
    head: [300, 68],
    arms: [
      [
        [222, 170],
        [196, 116],
      ],
      [
        [378, 170],
        [404, 116],
      ],
    ],
    legs: [
      [
        [222, 232],
        [292, 262],
        [318, 266],
      ],
      [
        [378, 232],
        [308, 258],
        [282, 266],
      ],
    ],
  });
  const village = (x, y) =>
    [
      [-38, -6, 0.62],
      [36, -8, 0.62],
      [0, 10, 0.86],
    ]
      .map(([dx, dy, size]) => hut(x + dx, y + dy, size, "#3a1c12", "#7c3a1c"))
      .join("");
  const places = [
    [82, 236],
    [76, 364],
    [524, 236],
    [518, 364],
  ];
  return (
    spray(300, 130, 220, 170, "#e8b880", 0.95) +
    hand(48, 56, 0.56, -10, BLOOD) +
    hand(552, 56, 0.56, 10, BLOOD) +
    farHerd([
      ["stag", 110, 130, 0.24],
      ["stag", 492, 130, 0.24, -1],
    ]) +
    pigment(
      limbs(
        [
          [
            [250, 280, 9],
            [190, 262, 9],
            [132, 250, 9],
          ],
          [
            [254, 296, 9],
            [200, 330, 9],
            [136, 362, 9],
          ],
          [
            [350, 280, 9],
            [410, 262, 9],
            [470, 250, 9],
          ],
          [
            [346, 296, 9],
            [400, 330, 9],
            [460, 362, 9],
          ],
        ],
        "#f4e4c0",
      ) +
        oval(300, 274, 118, 30, "#a4341a") +
        strokes(
          around(16, 300, 274, 112, 26).map(([x, y]) => [x, y, (x - 300) * 0.12, 9]),
          6,
          "#a4341a",
        ) +
        ruler.paint +
        limb(
          [
            [196, 20, 11],
            [198, 130, 12],
            [202, 262, 11],
          ],
          "#5a2410",
        ) +
        oval(196, 20, 17, 17, "#f4e4c0") +
        [
          [-24, -34],
          [-9, -54],
          [9, -54],
          [24, -34],
        ]
          .map(([dx, dy]) =>
            limb(
              [
                [300 + dx * 0.8, 42, 8],
                [300 + dx * 1.7, 42 + dy * 0.72, 11],
              ],
              "#a4341a",
            ),
          )
          .join("") +
        places.map(([x, y]) => village(x, y)).join(""),
    ) +
    fineLines(
      ruler.lines +
        fish(266, 352, 0.72, -8, "#17100c") +
        fish(272, 384, 0.72, 4, "#17100c") +
        fill("M318 346H372C376 372 366 392 345 392S314 372 318 346Z", "#8c2a17") +
        oval(345, 346, 27, 7, "#17100c") +
        dots(
          [
            [330, 340],
            [345, 335],
            [360, 340],
          ],
          8,
          "#f4e4c0",
        ),
    )
  );
};

const bisonCrown = () => {
  const crown =
    "M162 236C150 140 180 34 300 26 420 34 450 140 438 236 436 290 430 330 418 356 392 340 386 280 384 214 340 176 260 176 216 214 214 280 208 340 182 356 170 330 164 290 162 236Z";
  const guard = (x, look) =>
    placed(
      x,
      0,
      1,
      0,
      limb(
        [
          [26, 236, 8],
          [26, 372, 8],
        ],
        BONE,
      ) + fill("M14 240 26 198 38 240Z", CHALK),
      look,
    ) +
    posed({
      at: [x, 300],
      size: 1.75,
      ...STANDING,
      look,
      skin: CLAY,
      pelt: BLOOD,
      arms: [
        [
          [10, -14],
          [14, -22],
        ],
      ],
    });
  return (
    spray(300, 200, 290, 210, "#b8864e", 0.6) +
    farHerd(
      [
        ["bison", 60, 36, 0.44],
        ["bison", 540, 36, 0.44, -1],
      ],
      CLAY,
      0.45,
    ) +
    pigment(
      guard(62, 1) +
        guard(538, -1) +
        bulk(
          mirrored([
            [196, 130, 58],
            [122, 132, 50],
            [82, 88, 32],
            [92, 34, 7],
          ]),
          CREAM,
          { light: CHALK, shade: CLAY },
        ) +
        patch(
          "M130 420C150 356 220 330 300 330S450 356 470 420Z",
          BLOOD,
          spray(300, 340, 150, 26, RUST, 0.8),
        ) +
        patch(
          "M210 190C240 160 360 160 390 190 396 260 380 330 340 360 316 376 284 376 260 360 220 330 204 260 210 190Z",
          RUST,
          spray(300, 270, 60, 90, CLAY, 0.9) +
            spray(214, 300, 30, 90, SOOT, 0.75) +
            spray(386, 300, 30, 90, SOOT, 0.75) +
            fill("M200 214C260 226 340 226 400 214V246C340 256 260 256 200 246Z", COAL),
        ) +
        limb(
          [
            [300, 236, 16],
            [300, 268, 24],
            [300, 288, 38],
          ],
          HIDE,
        ) +
        patch(
          crown,
          SOOT,
          spray(300, 40, 150, 70, HIDE, 0.95) +
            spray(170, 300, 30, 90, HIDE, 0.6) +
            spray(430, 300, 30, 90, HIDE, 0.6),
        ) +
        oval(258, 234, 16, 10, CREAM) +
        oval(342, 234, 16, 10, CREAM) +
        limb(
          [
            [266, 322, 9],
            [300, 316, 11],
            [334, 322, 9],
          ],
          COAL,
        ) +
        oval(300, 388, 26, 22, CHALK) +
        oval(300, 388, 12, 10, BLOOD),
    ) +
    fineLines(
      within(fill(crown, COAL), fur(4, 90, 160, 30, 280, 310, 0, 24, 4, [COAL, HIDE, CLAY])) +
        dots(
          [
            [258, 234],
            [342, 234],
          ],
          7,
          COAL,
        ) +
        dots(
          [
            [290, 290],
            [310, 290],
          ],
          4,
          COAL,
        ) +
        stroke("M236 212 280 222M364 212 320 222", 7, COAL) +
        stroke(
          "M226 276 270 288M230 296 268 304M374 276 330 288M370 296 332 304M300 182V210",
          7,
          CHALK,
        ) +
        dots(
          [
            [190, 386],
            [220, 374],
            [250, 366],
            [350, 366],
            [380, 374],
            [410, 386],
          ],
          7,
          CREAM,
        ) +
        bandsOn(
          [
            [106, 122, 2.2, 22],
            [494, 122, 0.94, 22],
          ],
          6,
          RED_OCHRE,
        ),
    )
  );
};

const pointingTheWay = () => {
  const leader = person({
    size: 0.98,
    skin: "#8c2a17",
    light: "#e8804c",
    pelt: "#17100c",
    look: 1,
    hair: "long",
    hip: [138, 184],
    chest: [150, 106],
    head: [168, 48],
    arms: [
      [
        [110, 146],
        [128, 186],
      ],
      [
        [222, 92],
        [292, 76],
      ],
    ],
    legs: [
      [
        [118, 240],
        [96, 292],
        [120, 300],
      ],
      [
        [186, 226],
        [180, 286],
        [206, 294],
      ],
    ],
  });
  const crowd = Array.from({ length: 9 }, (unused, k) => {
    const row = k % 2;
    return posed({
      at: [306 + k * 34, 330 - row * 44 + (k % 3) * 5],
      size: 1.12,
      ...STANDING,
      look: -1,
      skin: ["#17100c", "#5a2010", "#17100c", "#7a3418"][k % 4],
      pelt: ["#c2401c", "#f8f0dc", "#8c2a17"][k % 3],
      arms: [
        [
          [14, -44],
          [18, -64],
        ],
        k % 3
          ? [
              [-12, -14],
              [-10, 2],
            ]
          : [
              [-10, -44],
              [-8, -64],
            ],
      ],
    });
  });
  return (
    spray(330, 150, 290, 170, "#fbecc0", 0.75) +
    pigment(
      `<g opacity=".75">${fill("M390 214 452 104 482 142 520 70 612 214Z", "#a4562c")}${fill("M500 106 520 70 542 106 530 118 518 104 508 118Z", "#fffaf0")}</g>` +
        shaded(
          fill("M-10 420V318C30 294 90 290 150 290 220 288 250 300 262 340L286 420Z", "#3a180e"),
          spray(120, 304, 130, 24, "#c87a40", 0.9),
        ) +
        leader.paint +
        crowd.filter((unused, k) => k % 2).join("") +
        crowd.filter((unused, k) => k % 2 === 0).join(""),
    ) +
    fineLines(
      leader.lines +
        stroke("M320 72H362M320 54 356 40M318 90 354 106", 7, "#8c2a17") +
        stroke("M60 330 90 360 80 400M170 320 180 370", 5, "#17100c"),
    )
  );
};

export const TECHS = {
  Chiefdom: { seed: 169, draw: rulerOverVillages },
  Chief: { seed: 170, draw: bisonCrown },
  Leadership: { seed: 171, draw: pointingTheWay },
};
