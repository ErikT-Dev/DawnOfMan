import { ground, villager } from "../background.mjs";
import { person, painted, lined } from "../figures.mjs";
import { stone } from "../fire_and_stones.mjs";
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
import { limb, limbs, placed, around } from "../shapes.mjs";

const ringOfStones = () => {
  const places = around(12, 300, 222, 206, 128, 0.12).sort(([, one], [, other]) => one - other);
  const menhir = ([x, y], k) => {
    const size = 0.74 + (y / 408) * 0.62;
    const d = [
      "M-21 0C-25-34-20-68-6-78 10-82 20-64 22-34L22 0Z",
      "M-22 0C-24-30-26-58-18-74L14-80C24-56 22-26 21 0Z",
      "M-19 0C-24-40-14-74 2-84 16-70 24-40 20 0Z",
    ][k % 3];
    return placed(
      x,
      y,
      size,
      0,
      shaded(
        fill(d, "#c8bca8"),
        spray(-10, -56, 20, 44, "#fbf4e4", 0.9) + spray(16, -14, 18, 50, "#4a3c30", 0.95),
      ),
    );
  };
  const shadow = ([x, y]) =>
    fill(
      `M${x - 14} ${y - 4}L${x + 18} ${y - 2}L${x + 108} ${y + 42}L${x + 74} ${y + 48}Z`,
      "#120b08",
    );
  const walkers = Array.from({ length: 7 }, (unused, k) =>
    villager(
      196 + k * 30,
      262 - Math.sin(k * 0.5) * 16,
      0.86,
      k % 2 === 0 ? "#c2562f" : "#e0a848",
      k % 2 === 0 ? CREAM : "#8c2a17",
    ),
  );
  return (
    spray(300, 226, 300, 170, "#c98a4e", 0.85) +
    hand(46, 54, 0.54, -10, "#c2562f") +
    hand(554, 54, 0.54, 10, "#c2562f") +
    pigment(
      `<ellipse cx="300" cy="226" rx="250" ry="160" fill="none" stroke="#2a1a12" stroke-width="16"/>` +
        places.map(shadow).join("") +
        places.map(menhir).join(""),
    ) +
    fineLines(
      walkers.join("") +
        stroke("M356 210 356 168", 4, COAL) +
        dots([[356, 164]], 6, "#f0a83c") +
        places
          .map(([x, y], k) =>
            k % 3 === 1 ? stroke(`M${x - 8} ${y - 34}a8 8 0 1 1 1 2`, 3.4, "#8c2a17") : "",
          )
          .join("") +
        strokes(tufts(9, 40, 60, 90, 480, 280, 2, -9), 2.4, "#a87a4a"),
    )
  );
};

const openMound = () => {
  const bone = (d, width) => stroke(d, width, CREAM);
  const skeleton =
    oval(196, 262, 29, 27, CREAM) +
    fill("M204 276 228 278 226 296 206 296Z", CREAM) +
    bone("M226 270 372 282", 9) +
    bone(
      "M252 252C262 262 262 292 250 304M274 252C284 264 284 294 272 308M296 254C306 266 306 296 294 310M318 258C326 268 326 294 316 306",
      7.5,
    ) +
    fill(
      "M364 264C390 258 400 274 392 288 400 302 380 314 364 302 374 290 374 276 364 264Z",
      CREAM,
    ) +
    bone("M390 280 440 250 478 290M392 294 432 270 462 306", 9) +
    bone("M478 290 492 284M462 306 478 304", 8) +
    bone("M240 256 274 232 316 240M240 300 270 318 310 316", 8);
  return (
    spray(300, 240, 320, 200, "#f0c088", 0.75) +
    `<g opacity=".75">${fineLines(villager(64, 212, 1.3, "#6a2414", CREAM, 1) + villager(104, 196, 1.2, "#6a2414", "#d8963a", 1) + villager(546, 214, 1.3, "#6a2414", CREAM, -1))}</g>` +
    hand(60, 56, 0.56, -10, "#8c2a17") +
    hand(540, 56, 0.56, 10, "#8c2a17") +
    pigment(
      fill(
        "M0 372C60 340 90 250 150 160 200 84 250 58 300 58S400 84 450 160C510 250 540 340 600 372V408H0Z",
        "#5a2414",
      ) +
        fill(
          "M44 372C90 320 124 236 170 172 214 112 262 88 300 88S386 112 430 172C476 236 510 320 556 372Z",
          "#c8863c",
        ) +
        [
          [186, 190],
          [214, 152],
          [252, 124],
          [298, 112],
          [344, 124],
          [384, 152],
          [414, 190],
        ]
          .map(([x, y], k) => stone(x, y, 30, 22, k % 2 === 0 ? "#8a7a6c" : "#a89684", "#e8dcc8"))
          .join("") +
        [
          [150, 236],
          [450, 236],
          [130, 290],
          [470, 230],
          [136, 344],
          [512, 344],
          [500, 290],
        ]
          .map(([x, y], k) => stone(x, y, 27, 27, k % 2 === 0 ? "#a89684" : "#8a7a6c", "#e8dcc8"))
          .join("") +
        fill("M156 352V240C172 176 236 144 304 144S444 176 488 246V352Z", COAL) +
        fill("M150 340H500V362H150Z", "#8a7a6c") +
        fill("M170 318C260 306 400 306 486 320V342H170Z", "#8c2a17") +
        skeleton +
        fill("M420 180 446 176 450 206C450 226 418 228 416 208Z", "#d8963a") +
        placed(
          236,
          190,
          0.7,
          -30,
          limb(
            [
              [0, 40, 10],
              [0, -30, 12],
            ],
            "#d8963a",
          ) + fill("M0-66C16-48 14-34 0-22-14-34-16-48 0-66Z", CREAM),
        ) +
        placed(530, 392, 1, 0, fill("M-34 8-28-60 24-66 36 6Z", "#a89684")),
    ) +
    fineLines(
      dots(
        [
          [188, 258],
          [206, 260],
        ],
        7,
        COAL,
      ) +
        stroke("M210 286V296M217 286V296M224 286V296", 2.6, COAL) +
        dots(
          [
            [232, 286],
            [240, 296],
            [250, 302],
            [262, 304],
            [232, 252],
          ],
          4.6,
          "#e8b04c",
        ) +
        stroke("M422 192H446", 4, "#5a1f10") +
        dots(around(9, 330, 188, 30, 14, 0.3, 2.9), 5, CREAM) +
        strokes(tufts(9, 16, 256, 58, 88, 8, 1, -14), 3, "#5a2414"),
    )
  );
};

const fourBearers = () => {
  const bearer = (x, skin, light, pelt, k) =>
    person({
      size: 0.92,
      skin,
      light,
      pelt,
      hair: "short",
      hip: [x, 284],
      chest: [x + 6, 208],
      head: [x + 20, 160],
      arms: [
        [
          [x - 18, 186],
          [x - 4, 140],
        ],
        [
          [x - 30, 190],
          [x - 14, 142],
        ],
      ],
      legs: [
        [
          [x + 30, 326],
          [x + 18 + k * 6, 378],
          [x + 46 + k * 6, 386],
        ],
        [
          [x - 8, 334],
          [x - 34, 376],
          [x - 8, 388],
        ],
      ],
      skirt: 0.62,
    });
  const xs = [74, 206, 338, 470];
  const bearers = xs.map((x, k) =>
    bearer(
      x,
      k % 2 === 0 ? "#7a2614" : "#2a140c",
      k % 2 === 0 ? "#d8784a" : "#8a4a2c",
      k % 2 === 0 ? COAL : "#a4391e",
      k % 2,
    ),
  );
  const wrapped = limb(
    [
      [118, 92, 34],
      [176, 90, 60],
      [300, 86, 78],
      [408, 90, 62],
      [456, 88, 46],
      [492, 86, 54],
    ],
    "#f0e6d0",
  );
  return (
    spray(300, 110, 320, 130, "#c8502a", 0.55) +
    spray(300, 290, 320, 140, "#f4dca0", 0.6) +
    hand(42, 56, 0.5, -10, "#93301b") +
    pigment(
      ground(394, "#5a2a18") +
        painted(bearers) +
        shaded(wrapped, spray(300, 124, 220, 26, "#a4683a", 0.8)) +
        limb(
          [
            [24, 134, 13],
            [300, 130, 14],
            [578, 134, 13],
          ],
          "#3a1a10",
        ) +
        limbs(
          xs.map((x) => [
            [x - 22, 142, 14],
            [x - 10, 128, 17],
            [x + 4, 138, 12],
          ]),
          "#3a1a10",
        ),
    ) +
    fineLines(
      lined(bearers) +
        stroke(
          "M150 64 164 116M186 58 200 120M226 50 240 124M268 48 282 126M312 46 324 126M356 50 366 122M396 58 404 118M436 66 440 110",
          5.5,
          "#8c2a17",
        ) +
        stroke("M208 122V136M330 124V136M430 114V136", 5, "#d8963a") +
        dots(
          tufts(14, 60, 60, 14, 480, 40, 0, 0).map(([x, y]) => [x, y]),
          3.4,
          "#a42a16",
        ) +
        stroke("M478 72Q496 66 512 76M478 98Q496 106 512 96", 4, "#8c2a17"),
    )
  );
};

export const TECHS = {
  "Stone Circle": { seed: 91, draw: ringOfStones },
  Tomb: { seed: 92, draw: openMound },
  "Burial Rites": { seed: 93, draw: fourBearers },
};
