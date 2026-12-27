import { ground, villager } from "../background.mjs";
import { person } from "../figures.mjs";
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
  BONE,
  CHALK,
  CLAY,
  COAL,
  CREAM,
  EARTH,
  HIDE,
  OCHRE,
  RED_OCHRE,
  RUST,
  SOOT,
  STRAW,
} from "../palette.mjs";
import { bulk, grass, hairs, patch } from "../patches.mjs";
import { around, limb, limbs } from "../shapes.mjs";

const notchedSun = () => {
  const rays = around(18, 300, 164, 1, 1, 0.1).map(([x, y], k) => {
    const [dx, dy] = [x - 300, y - 164];
    const long = k % 2 === 0 ? 196 : 164;
    return fill(
      `M${300 + dx * 124 - dy * 15} ${164 + dy * 124 + dx * 15}L${300 + dx * long} ${164 + dy * long}L${300 + dx * 124 + dy * 15} ${164 + dy * 124 - dx * 15}Z`,
      k % 2 === 0 ? BLOOD : OCHRE,
    );
  });
  const ridge =
    "M0 408V262L40 236 84 252 122 206 168 222 206 186 240 238 262 300 300 322 338 300 360 238 398 190 432 224 474 204 512 246 556 226 600 258V408Z";
  return (
    spray(300, 170, 300, 220, "#fbe8b0", 0.7) +
    hand(48, 72, 0.56, -10, "#93301b") +
    hand(552, 72, 0.56, 10, "#93301b") +
    pigment(
      rays.join("") +
        shaded(oval(300, 164, 114, 112, RED_OCHRE), spray(270, 130, 100, 90, "#d8a04c", 0.75)) +
        fill("M252 408 286 316H314L348 408Z", CLAY) +
        fill(ridge, SOOT) +
        fill("M268 304 300 322 332 304 372 408H228Z", OCHRE) +
        limb(
          [
            [300, 300, 13],
            [300, 372, 15],
          ],
          SOOT,
        ) +
        fill("M294 372 306 372 336 408 312 408Z", "#5a2414"),
    ) +
    fineLines(
      villager(
        116,
        372,
        1.35,
        RUST,
        CREAM,
        1,
        stroke("M-7-30-13-16-9-4M9-30 22-40 34-50", 5, RUST),
      ) +
        villager(66, 376, 1.15, "#a4482a", "#d8a04c", 1) +
        villager(
          482,
          372,
          1.35,
          RUST,
          CREAM,
          -1,
          stroke("M-7-30-13-16-9-4M9-30 22-40 34-50", 5, RUST),
        ) +
        villager(534, 376, 1.15, "#a4482a", "#d8a04c", -1) +
        [82, 64]
          .map(
            (reach) =>
              `<ellipse cx="300" cy="164" rx="${reach}" ry="${reach - 2}" fill="none" stroke="${BLOOD}" stroke-width="4" stroke-dasharray="${reach === 82 ? "2 13" : "9 15"}" stroke-linecap="round"/>`,
          )
          .join("") +
        dots(around(12, 300, 164, 40, 39), 6, BLOOD) +
        dots([[300, 164]], 14, BLOOD) +
        stroke(
          "M212 300 224 294M206 320 220 316M204 342 218 340M388 300 376 294M394 320 380 316M396 342 382 340",
          6,
          CREAM,
        ),
    )
  );
};

const sevenMoons = () => {
  const moon = (x, y, r, part, k) => {
    const lit = `M${x} ${y - r}A${r} ${r} 0 0 1 ${x} ${y + r}`;
    const inner = Math.abs(1 - 2 * part) * r;
    const d = `${lit}A${inner.toFixed(1)} ${r} 0 0 ${part < 0.5 ? 0 : 1} ${x} ${y - r}Z`;
    return (
      oval(x, y, r + 3, r + 3, "#1c1410") +
      shaded(
        fill(d, CREAM),
        spray(x - 4, y + 8, r * 0.6, r * 0.5, k === 6 ? "#a8906c" : "#c8a468", 0.7),
      )
    );
  };
  const places = Array.from({ length: 7 }, (unused, k) => [
    56 + k * 81.5,
    196 - Math.sin((k / 6) * Math.PI) * 108,
    35 + (k === 6 ? 5 : 0),
    [0.16, 0.3, 0.42, 0.55, 0.7, 0.86, 1][k],
  ]);
  const owl =
    fill(
      "M300 206C340 206 352 236 350 270 350 320 334 356 300 372 266 356 250 320 250 270 248 236 260 206 300 206Z",
      "#c8803c",
    ) +
    fill("M256 232 250 192 284 214ZM344 232 350 192 316 214Z", "#c8803c") +
    fill(
      "M254 260C232 290 234 330 256 354 266 330 264 290 254 260ZM346 260C368 290 366 330 344 354 334 330 336 290 346 260Z",
      "#7a3a1c",
    ) +
    oval(280, 248, 21, 21, CREAM) +
    oval(320, 248, 21, 21, CREAM) +
    fill("M292 262H308L300 282Z", "#2a140c");
  return (
    spray(300, 130, 330, 150, "#8a7a6a", 0.6) +
    spray(300, 290, 170, 130, "#c9965a", 0.5) +
    hand(70, 350, 0.56, -10, "#c2562f") +
    hand(530, 350, 0.56, 10, "#c2562f") +
    pigment(
      places.map((given, k) => moon(...given, k)).join("") +
        places
          .map(([x, y], k) =>
            strokes(
              Array.from({ length: k + 1 }, (unused, n) => [x - k * 4.6 + n * 9.2, y + 56, 0, 20]),
              6,
              "#d8803c",
            ),
          )
          .join("") +
        limb(
          [
            [90, 392, 14],
            [220, 374, 20],
            [380, 372, 20],
            [520, 386, 12],
          ],
          "#1c100a",
        ) +
        owl,
    ) +
    fineLines(
      dots(
        [
          [281, 248],
          [319, 248],
        ],
        11,
        COAL,
      ) +
        dots(
          [
            [278, 244],
            [316, 244],
          ],
          3,
          CREAM,
        ) +
        stroke(
          "M280 296 288 304 296 296M304 296 312 304 320 296M272 314 280 322 288 314M292 314 300 322 308 314M312 314 320 322 328 314M284 334 292 342 300 334M302 334 310 342 318 334",
          4,
          "#4a1e10",
        ) +
        stroke("M284 366V382M294 368V384M306 368V384M316 366V382", 5, CREAM) +
        dots(
          [
            [130, 260],
            [170, 300],
            [214, 250],
            [404, 260],
            [440, 306],
            [476, 250],
            [40, 40],
            [130, 50],
            [470, 46],
            [560, 36],
            [300, 26],
          ],
          3.6,
          CREAM,
        ),
    )
  );
};

const starBull = () => {
  const spark = ([x, y, r]) =>
    fill(
      `M${x} ${y - r * 1.8}Q${x + r * 0.35} ${y - r * 0.35} ${x + r * 1.6} ${y}Q${x + r * 0.35} ${y + r * 0.35} ${x} ${y + r * 1.8}Q${x - r * 0.35} ${y + r * 0.35} ${x - r * 1.6} ${y}Q${x - r * 0.35} ${y - r * 0.35} ${x} ${y - r * 1.8}Z`,
      CHALK,
    );
  const bull = [
    [
      [206, 148, 84],
      [290, 154, 88],
      [372, 142, 108],
      [420, 140, 82],
    ],
    [
      [420, 138, 70],
      [466, 158, 50],
      [506, 186, 34],
    ],
    [
      [196, 160, 58],
      [176, 226, 28],
      [190, 300, 17],
    ],
    [
      [390, 176, 48],
      [408, 236, 25],
      [396, 304, 17],
    ],
    [
      [172, 128, 16],
      [138, 168, 11],
      [134, 226, 17],
    ],
  ];
  const farLegs = [
    [
      [234, 170, 46],
      [246, 230, 23],
      [238, 294, 15],
    ],
    [
      [352, 176, 42],
      [340, 236, 22],
      [352, 296, 15],
    ],
  ];
  const horns = [
    [
      [446, 116, 20],
      [484, 100, 17],
      [496, 60, 8],
    ],
    [
      [462, 126, 20],
      [522, 122, 17],
      [548, 82, 8],
    ],
  ];
  const stars = [
    [172, 130, 11],
    [240, 116, 10],
    [312, 122, 9],
    [372, 96, 13],
    [430, 112, 11],
    [498, 58, 12],
    [550, 80, 12],
    [508, 186, 11],
    [420, 176, 10],
    [396, 236, 9],
    [396, 306, 11],
    [350, 298, 9],
    [286, 184, 10],
    [200, 186, 10],
    [178, 238, 9],
    [190, 302, 11],
    [238, 296, 9],
    [134, 226, 9],
  ];
  const between = ([x, y], [toX, toY]) =>
    [0.3, 0.5, 0.7].map((part) => [x + (toX - x) * part, y + (toY - y) * part]);
  const gazer = person({
    size: 0.92,
    skin: CLAY,
    light: STRAW,
    pelt: OCHRE,
    hip: [74, 304],
    chest: [76, 228],
    head: [94, 180],
    turn: -22,
    arms: [
      [
        [50, 264],
        [44, 304],
      ],
      [
        [118, 206],
        [160, 166],
      ],
    ],
    legs: [
      [
        [92, 346],
        [90, 390],
        [116, 394],
      ],
      [
        [60, 348],
        [48, 390],
        [74, 394],
      ],
    ],
  });
  return (
    pigment(
      patch(
        "M96 40C180 14 300 24 400 16 500 10 580 40 586 120 596 210 584 300 520 342 430 372 300 356 214 364 130 366 116 320 122 260 110 180 60 90 96 40Z",
        COAL,
        spray(330, 170, 260, 150, SOOT, 0.9),
      ),
    ) +
    hand(560, 380, 0.48, 8, BLOOD) +
    pigment(
      limbs(farLegs, SOOT) +
        bulk(bull, HIDE, { light: "#a4562c", shade: SOOT }) +
        limbs(horns, BONE) +
        stars.map(spark).join("") +
        ground(398, EARTH) +
        gazer.paint,
    ) +
    fineLines(
      hairs(bull, 5, 60, [-14, 5], [SOOT, CLAY]) +
        dots(
          stars.slice(0, -1).flatMap((star, k) => between(star, stars[k + 1])),
          3.2,
          CREAM,
        ) +
        gazer.lines +
        dots(
          [
            [130, 84],
            [150, 60],
            [230, 60],
            [290, 50],
            [420, 50],
            [560, 160],
            [540, 230],
            [470, 260],
            [490, 310],
            [300, 250],
            [296, 326],
            [450, 330],
            [548, 290],
            [160, 340],
            [330, 72],
          ],
          3.6,
          BONE,
        ) +
        dots([[478, 158]], 4.4, CHALK) +
        grass(9, 402, SOOT),
    )
  );
};

export const TECHS = {
  "Solar Calendar": { seed: 79, draw: notchedSun },
  "Lunar Calendar": { seed: 80, draw: sevenMoons },
  Astrology: { seed: 81, draw: starBull },
};
