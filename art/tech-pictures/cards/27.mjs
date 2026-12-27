import { ground, villager } from "../background.mjs";
import { person } from "../figures.mjs";
import { tufts } from "../fur.mjs";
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
import { shape, limb, limbs, around } from "../shapes.mjs";

const notchedSun = () => {
  const rays = around(18, 300, 164, 1, 1, 0.1).map(([x, y], k) => {
    const [dx, dy] = [x - 300, y - 164];
    const long = k % 2 === 0 ? 196 : 164;
    return fill(
      `M${300 + dx * 124 - dy * 15} ${164 + dy * 124 + dx * 15}L${300 + dx * long} ${164 + dy * long}L${300 + dx * 124 + dy * 15} ${164 + dy * 124 - dx * 15}Z`,
      k % 2 === 0 ? "#a42a16" : "#d8701e",
    );
  });
  const ridge =
    "M0 408V262L40 236 84 252 122 206 168 222 206 186 240 238 262 300 300 322 338 300 360 238 398 190 432 224 474 204 512 246 556 226 600 258V408Z";
  return (
    spray(300, 170, 300, 220, "#fbe8b0", 0.95) +
    hand(48, 72, 0.56, -10, "#93301b") +
    hand(552, 72, 0.56, 10, "#93301b") +
    pigment(
      rays.join("") +
        shaded(oval(300, 164, 114, 112, "#c8401a"), spray(270, 130, 100, 90, "#f0a83c", 0.95)) +
        fill("M252 408 286 316H314L348 408Z", "#e8862a") +
        fill(ridge, "#24120c") +
        fill("M268 304 300 322 332 304 372 408H228Z", "#e8a03c") +
        limb(
          [
            [300, 300, 13],
            [300, 372, 15],
          ],
          "#24120c",
        ) +
        fill("M294 372 306 372 336 408 312 408Z", "#5a2414"),
    ) +
    fineLines(
      villager(
        116,
        372,
        1.35,
        "#c8602e",
        CREAM,
        1,
        stroke("M-7-30-13-16-9-4M9-30 22-40 34-50", 5, "#c8602e"),
      ) +
        villager(66, 376, 1.15, "#a4482a", "#d8a04c", 1) +
        villager(
          482,
          372,
          1.35,
          "#c8602e",
          CREAM,
          -1,
          stroke("M-7-30-13-16-9-4M9-30 22-40 34-50", 5, "#c8602e"),
        ) +
        villager(534, 376, 1.15, "#a4482a", "#d8a04c", -1) +
        [82, 100, 64]
          .map(
            (reach) =>
              `<ellipse cx="300" cy="164" rx="${reach}" ry="${reach - 2}" fill="none" stroke="#7a1c0c" stroke-width="4" stroke-dasharray="${reach === 82 ? "2 13" : "none"}" stroke-linecap="round"/>`,
          )
          .join("") +
        dots(around(12, 300, 164, 40, 39), 6, "#7a1c0c") +
        dots([[300, 164]], 14, "#7a1c0c") +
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
  const STARS = [
    [508, 74, 13],
    [470, 128, 11],
    [420, 92, 12],
    [366, 138, 13],
    [300, 112, 11],
    [214, 112, 13],
    [156, 146, 11],
    [146, 206, 11],
    [176, 236, 9],
    [168, 300, 12],
    [210, 238, 10],
    [292, 232, 11],
    [350, 240, 10],
    [342, 306, 12],
    [384, 232, 10],
    [424, 204, 11],
    [486, 214, 13],
    [506, 178, 11],
  ];
  const star = ([x, y, r]) =>
    fill(
      around(10, x, y, 1, 1, -1.57)
        .map(
          ([sx, sy], k) =>
            `${k === 0 ? "M" : "L"}${(x + (sx - x) * r * (k % 2 === 0 ? 1.65 : 0.68)).toFixed(1)} ${(y + (sy - y) * r * (k % 2 === 0 ? 1.65 : 0.68)).toFixed(1)}`,
        )
        .join("") + "Z",
      "#fbf0d0",
    );
  const path = (list) => `M${list.map(([x, y]) => `${x} ${y}`).join("L")}`;
  const gazer = person({
    size: 0.86,
    skin: "#b8502a",
    pelt: "#e0a848",
    hair: "long",
    hip: [82, 308],
    chest: [84, 236],
    head: [100, 192],
    turn: -22,
    arms: [
      [
        [60, 270],
        [54, 308],
      ],
      [
        [122, 214],
        [168, 176],
      ],
    ],
    legs: [
      [
        [100, 348],
        [98, 390],
        [122, 394],
      ],
      [
        [70, 350],
        [58, 390],
        [82, 394],
      ],
    ],
  });
  return (
    pigment(
      fill(
        shape([
          [66, 60],
          [200, 28],
          [360, 24],
          [520, 24],
          [576, 110],
          [574, 250],
          [520, 344],
          [380, 366],
          [220, 362],
          [120, 330],
          [40, 250],
          [30, 140],
        ]),
        "#191a24",
      ),
    ) +
    spray(320, 180, 240, 140, "#4a5470", 0.75) +
    hand(568, 372, 0.5, 8, "#a4391e") +
    pigment(
      fill(`${path(STARS.slice(1))}Z`, "#2e3a5c") +
        limbs(
          [
            [
              [474, 126, 19],
              [512, 116, 16],
              [512, 76, 5],
            ],
            [
              [486, 134, 19],
              [540, 138, 16],
              [550, 102, 5],
            ],
          ],
          "#e8c890",
        ) +
        stroke(
          path(STARS) +
            path([STARS[17], STARS[1], [548, 104]]) +
            path([
              [210, 238],
              [226, 322],
              [250, 236],
            ]) +
            path([
              [384, 232],
              [408, 318],
              [424, 204],
            ]),
          7,
          "#d89a48",
        ) +
        STARS.map(star).join("") +
        star([548, 104, 11]) +
        star([466, 170, 9]) +
        star([226, 322, 11]) +
        star([408, 318, 11]) +
        fill("M236 62C290 52 330 56 372 68 330 70 290 76 240 72Z", "#e8c890") +
        star([240, 66, 13]) +
        ground(396, "#4a2414") +
        gazer.paint +
        limb(
          [
            [166, 178, 17],
            [186, 160, 9],
          ],
          "#b8502a",
        ),
    ) +
    fineLines(
      gazer.lines +
        dots(
          [
            [120, 90],
            [90, 130],
            [260, 160],
            [330, 186],
            [240, 196],
            [396, 170],
            [440, 270],
            [500, 280],
            [400, 320],
            [260, 316],
            [230, 340],
            [470, 316],
            [540, 200],
            [440, 46],
            [160, 70],
            [540, 60],
            [120, 270],
            [300, 338],
          ],
          3.4,
          "#e8dcc0",
        ) +
        strokes(tufts(9, 50, 10, 394, 580, 12, 1, -13), 2.8, "#4a2414"),
    )
  );
};

export const TECHS = {
  "Solar Calendar": { seed: 79, draw: notchedSun },
  "Lunar Calendar": { seed: 80, draw: sevenMoons },
  Astrology: { seed: 81, draw: starBull },
};
