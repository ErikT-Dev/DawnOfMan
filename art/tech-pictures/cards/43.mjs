import { grip } from "../figures.mjs";
import { tufts } from "../fur.mjs";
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
import {
  BLOOD,
  CHALK,
  CLAY,
  COAL,
  CREAM,
  HIDE,
  OCHRE,
  RED_OCHRE,
  RUST,
  SOOT,
  STRAW,
} from "../palette.mjs";
import { bandsOn, bulk, farHerd, patch } from "../patches.mjs";
import { limb, limbs, placed } from "../shapes.mjs";

const needleAndHides = () => {
  const seam = Array.from({ length: 7 }, (unused, k) => 40 + k * 50);
  const hold = [
    [
      [650, 14, 84],
      [592, 44, 62],
      [560, 66, 54],
    ],
    [
      [556, 50, 32],
      [528, 78, 28],
      [510, 108, 20],
    ],
  ];
  const under = [
    [
      [590, 80, 50],
      [586, 122, 32],
      [546, 146, 22],
    ],
    [
      [610, 84, 46],
      [604, 148, 28],
      [574, 172, 19],
    ],
  ];
  return (
    pigment(
      patch(
        "M-10 -10H610V198C560 188 520 204 460 194 380 184 320 204 240 194 160 186 80 204 -10 192Z",
        "#4a1f12",
        spray(200, 60, 280, 90, HIDE, 0.95) + spray(560, 180, 160, 90, COAL, 0.6),
      ) +
        patch(
          "M-10 420H610V216C560 208 520 222 460 214 380 206 320 224 240 214 160 206 80 224 -10 212Z",
          OCHRE,
          spray(240, 330, 300, 90, STRAW, 0.9) + spray(560, 400, 160, 90, HIDE, 0.6),
        ) +
        limb(
          [
            [340, 256, 11],
            [392, 340, 12],
            [500, 380, 12],
            [570, 310, 11],
            [530, 216, 11],
            [524, 130, 9],
          ],
          RED_OCHRE,
        ) +
        limbs(
          seam.map((x) => [
            [x - 10, 152, 15],
            [x + 10, 256, 15],
          ]),
          CREAM,
        ) +
        limbs(under, HIDE) +
        limb(
          [
            [360, 330, 6],
            [452, 206, 26],
            [530, 100, 31],
          ],
          CHALK,
        ) +
        placed(518, 116, 1, 39, oval(0, 0, 6, 17, SOOT)) +
        bulk(hold, RUST, { light: "#e0a070", shade: BLOOD }),
    ) +
    hand(70, 60, 0.6, -10, STRAW) +
    farHerd(
      [
        ["stag", 170, 62, 0.24],
        ["stag", 232, 70, 0.18],
        ["bison", 380, 62, 0.6],
      ],
      CLAY,
      0.6,
    ) +
    fineLines(
      dots(
        seam.flatMap((x) => [
          [x - 11, 146],
          [x + 11, 262],
        ]),
        7,
        COAL,
      ) +
        dots(
          [
            [382, 148],
            [404, 262],
          ],
          7,
          COAL,
        ) +
        strokes(tufts(4, 60, 10, 6, 500, 118, 3, 15), 3.4, COAL) +
        strokes(tufts(14, 44, 10, 284, 560, 110, 3, 14), 3.4, HIDE) +
        stroke("M424 252 492 162M442 252 480 200", 3.4, CLAY) +
        bandsOn(
          [
            [600, 38, 1.1, 32],
            [586, 46, 1.1, 30],
          ],
          6,
        ) +
        dots(
          Array.from({ length: 12 }, (unused, k) => [60 + k * 15, 356 + (k % 2) * 10]),
          4,
          BLOOD,
        ),
    )
  );
};

const boringAwl = () => {
  const fist = grip({
    at: [300, 108],
    size: 1.15,
    skin: "#8c3418",
    light: "#e08a50",
    elbow: [-240, -20],
  });
  return (
    spray(330, 170, 290, 200, "#e8b070", 0.6) +
    hand(544, 70, 0.6, 10, "#8c2a17") +
    hand(470, 50, 0.5, -8, "#8c2a17") +
    pigment(
      shaded(
        fill(
          "M20 330C90 296 200 306 300 300S520 292 584 322L560 400C440 412 160 412 44 398Z",
          "#d88a38",
        ),
        spray(200, 320, 220, 30, "#f8d090", 0.9) + spray(320, 400, 300, 40, "#6a2c10", 0.9),
      ) +
        fill("M270 312C280 298 324 298 334 312 324 326 282 326 270 312Z", "#17100c") +
        fill("M282 130H320L310 250 302 318 294 250Z", "#2a1a14") +
        fill("M288 130H314L306 246 302 306 297 246Z", "#f4ead4") +
        limb(
          [
            [300, 152, 42],
            [300, 90, 50],
            [300, 24, 60],
          ],
          "#17100c",
        ) +
        shaded(
          limb(
            [
              [300, 152, 32],
              [300, 90, 40],
              [300, 26, 50],
            ],
            "#c8963c",
          ),
          spray(290, 20, 24, 60, "#f8e0a0", 0.9),
        ) +
        fist.paint +
        [92, 148, 204, 404, 460, 516]
          .map((x, k) => oval(x, 330 + Math.abs(k - 2.5) * 2, 13, 8, "#17100c"))
          .join("") +
        limb(
          [
            [338, 304, 13],
            [366, 280, 13],
            [390, 292, 12],
            [378, 312, 9],
            [364, 300, 6],
          ],
          "#8a4a1c",
        ),
    ) +
    fineLines(
      fist.lines +
        stroke("M280 156H320M282 166H318", 5, "#8c2a17") +
        stroke(
          "M352 216C378 236 376 262 350 274M350 274 354 256M350 274 368 274M252 216C228 236 230 262 254 274M254 274 250 256M254 274 236 274",
          5.4,
          "#8c2a17",
        ) +
        strokes(tufts(4, 30, 60, 352, 480, 34, 3, 12), 2.8, "#5a2410") +
        dots(
          [
            [60, 268],
            [84, 256],
            [108, 266],
            [500, 262],
            [524, 250],
            [548, 262],
          ],
          5,
          "#8c2a17",
        ),
    )
  );
};

const fourBoneTools = () => {
  const bone = "#f0e4c8";
  const dark = "#1c100c";
  const lit = (art, x) => shaded(art, spray(x + 24, 260, 28, 170, "#a87840", 0.75));
  const needle = fill(
    "M74 330C64 250 62 150 70 84 74 62 98 62 102 84 110 150 104 250 88 372Z",
    bone,
  );
  const hook =
    limb(
      [
        [204, 76, 24],
        [200, 190, 28],
        [202, 290, 32],
        [236, 336, 32],
        [274, 300, 26],
        [272, 254, 8],
      ],
      bone,
    ) +
    fill("M262 262 294 286 278 236Z", bone) +
    oval(204, 70, 19, 15, bone);
  const spoon =
    limb(
      [
        [380, 384, 26],
        [376, 290, 22],
        [380, 200, 30],
      ],
      bone,
    ) + oval(380, 128, 50, 72, bone);
  const scraper = fill(
    "M480 70C510 54 552 54 578 72L566 210C562 240 556 300 554 372 540 388 520 388 506 372 504 300 500 240 494 210Z",
    bone,
  );
  return (
    spray(300, 220, 320, 200, "#c98a4e", 0.65) +
    pigment(
      fill("M20 396C120 384 480 384 580 396V408H20Z", "#2a1a14") +
        lit(needle, 84) +
        lit(hook, 200) +
        lit(spoon, 384) +
        lit(scraper, 536) +
        oval(86, 98, 6, 17, dark) +
        oval(380, 126, 33, 52, "#8a5a30") +
        shaded(oval(380, 126, 33, 52, "#a87840"), spray(370, 150, 30, 40, "#e8c890", 0.9)) +
        oval(204, 72, 6, 5, dark),
    ) +
    fineLines(
      stroke(
        "M482 74V92M494 68V90M506 65V88M518 63V87M530 62V87M542 62V87M554 64V88M566 68V90M576 74V92",
        3.4,
        "#5a3418",
      ) +
        stroke("M510 230 552 230M511 244 550 244M512 258 549 258", 5, "#8c2a17") +
        stroke("M368 250H390M368 262H389M369 274H389", 5, "#8c2a17") +
        stroke("M190 110H216M189 122H216M188 134H216", 5, "#8c2a17") +
        stroke("M100 100C130 130 110 170 134 200S126 270 140 300", 5, "#c2562f") +
        stroke("M204 62C214 36 240 40 250 14", 5, "#c2562f") +
        dots(
          [
            [530, 330],
            [530, 346],
            [530, 314],
          ],
          4.4,
          dark,
        ) +
        strokes(tufts(6, 18, 60, 366, 480, 20, 12, 3), 4, "#e0cca0"),
    )
  );
};

export const TECHS = {
  Sewing: { seed: 124, draw: needleAndHides },
  Awl: { seed: 125, draw: boringAwl },
  "Bone Tools": { seed: 126, draw: fourBoneTools },
};
